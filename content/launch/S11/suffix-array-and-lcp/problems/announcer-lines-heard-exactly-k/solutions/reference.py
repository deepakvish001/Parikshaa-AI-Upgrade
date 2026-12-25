import sys
from collections import deque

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


def count_runs(s, k):
    n = len(s)
    if k > n:
        return 0
    sa, rank, lcp = build(s)
    lcp.append(0)
    window = deque()
    total = 0
    for p in range(1, n + 1):
        if k > 1 and p > 1:
            while window and lcp[window[-1]] >= lcp[p - 1]:
                window.pop()
            window.append(p - 1)
        left = p - k
        if left < 0:
            continue
        if k == 1:
            shared = n - sa[left]
        else:
            while window[0] <= left:
                window.popleft()
            shared = lcp[window[0]]
        outside = max(lcp[left], lcp[p])
        total += max(0, shared - outside)  # viz: block
    return total


def main():
    data = sys.stdin.read().split()
    print(count_runs(data[0], int(data[1])))


main()
