import sys


def build(s):
    # suffix order, ranks, and lcp[p] = common start of the suffixes at sorted places p - 1 and p
    n = len(s)
    rank = list(s)
    sa = list(range(n))
    k = 1
    while True:
        base = max(rank) + 2
        key = [r * base for r in rank]
        for i in range(n - k):
            key[i] += rank[i + k] + 1
        sa.sort(key=key.__getitem__)
        rank = [0] * n
        r = 0
        last = key[sa[0]]
        for i in sa:
            if key[i] != last:
                r += 1
                last = key[i]
            rank[i] = r
        if r == n - 1:
            break
        k *= 2
    lcp = [0] * n
    h = 0
    for i in range(n):
        p = rank[i]
        if p == 0:
            h = 0
            continue
        j = sa[p - 1]
        while i + h < n and j + h < n and s[i + h] == s[j + h]:
            h += 1
        lcp[p] = h
        if h:
            h -= 1
    return sa, rank, lcp


def tell_tale_words(s):
    n = len(s)
    letter = [ord(c) - 97 for c in s]
    sa, rank, lcp = build(letter)
    words = length = 0

    def close(node):
        nonlocal words, length
        depth, full, branches, had = node
        here = branches * bin(full).count("1") - had if branches > 1 else 0
        words += here
        length += here * (depth + 2)

    def attach(node, mask, deep):
        node[1] |= mask
        if deep > node[0]:
            node[2] += 1
            node[3] += bin(mask).count("1")

    stack = [[0, 0, 0, 0]]
    for p in range(1, n + 1):
        i = sa[p - 1]
        mask = 1 << letter[i - 1] if i else 0
        deep = n - i
        common = lcp[p] if p < n else 0
        while stack[-1][0] > common:
            node = stack.pop()
            attach(node, mask, deep)
            close(node)
            deep, mask = node[0], node[1]
        if stack[-1][0] < common:
            stack.append([common, 0, 0, 0])
        attach(stack[-1], mask, deep)  # viz: join
    root = stack[0]
    for c in set(letter):
        root[1] |= 1 << c
    close(root)
    return words, length


def main():
    print(*tell_tale_words(sys.stdin.read().split()[0]))


main()
