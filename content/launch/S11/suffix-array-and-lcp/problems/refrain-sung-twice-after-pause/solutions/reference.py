import sys


def build(s):
    n = len(s)
    rank = [ord(c) for c in s]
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


def count_returning(s, g):
    n = len(s)
    sa, rank, lcp = build(s)
    lcp.append(0)
    stack = [[0, n, 0]]
    total = 0
    for p in range(1, n + 1):
        depth = lcp[p]
        low = high = sa[p - 1]
        while stack[-1][0] > depth:
            node = stack.pop()
            low = min(low, node[1])
            high = max(high, node[2])
            outer = max(depth, stack[-1][0])
            fits = min(node[0], high - low - g)
            total += max(0, fits - outer)  # viz: close
        if stack[-1][0] == depth:
            stack[-1][1] = min(stack[-1][1], low)
            stack[-1][2] = max(stack[-1][2], high)
        else:
            stack.append([depth, low, high])  # viz: open
    return total


def main():
    data = sys.stdin.read().split()
    print(count_returning(data[0], int(data[1])))


main()
