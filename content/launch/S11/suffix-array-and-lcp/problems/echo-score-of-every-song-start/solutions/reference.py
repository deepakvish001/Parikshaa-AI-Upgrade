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


def echo_scores(s):
    n = len(s)
    sa, rank, lcp = build(s)
    score = [0] * n
    stack = []
    total = 0
    for p in range(1, n):
        value, many = lcp[p], 1
        while stack and stack[-1][0] >= value:
            old, count = stack.pop()
            total -= old * count
            many += count
        stack.append((value, many))
        total += value * many
        score[sa[p]] += total  # viz: down
    stack = []
    total = 0
    for p in range(n - 2, -1, -1):
        value, many = lcp[p + 1], 1
        while stack and stack[-1][0] >= value:
            old, count = stack.pop()
            total -= old * count
            many += count
        stack.append((value, many))
        total += value * many
        score[sa[p]] += total  # viz: up
    return score


def main():
    print(*echo_scores(sys.stdin.read().split()[0]))


main()
