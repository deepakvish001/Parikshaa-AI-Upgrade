import sys


def shortest_run(s, r):
    # Return (length, start) with start from 1, or (-1,) when no block works.
    need = sorted(r)
    m = len(need)
    size = 1
    while size < m:
        size *= 2
    big = 10**9
    low = [big] * (2 * size)
    lazy = [0] * (2 * size)
    for j in range(m):
        low[size + j] = j - m
    for k in range(size - 1, 0, -1):
        low[k] = min(low[2 * k], low[2 * k + 1])

    def add(count, value):
        if count == 0:
            return
        k = size + count - 1
        low[k] += value
        lazy[k] += value
        while k > 1:
            if k & 1:
                low[k - 1] += value
                lazy[k - 1] += value
            k >>= 1
            a, b = low[2 * k], low[2 * k + 1]
            low[k] = (a if a < b else b) + lazy[k]

    have = [j - m for j in range(m)]

    def add(count, value):
        for j in range(count):
            have[j] += value
        low[1] = min(have)

    able = [bisect_right(need, x) for x in s]
    best = (-1,)
    left = 0
    for right in range(len(s)):
        add(able[right], 1)
        while low[1] >= 0:
            length = right - left + 1
            if len(best) == 1 or length < best[0]:
                best = (length, left + 1)
            add(able[left], -1)  # viz: shrink
            left += 1
    return best


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    print(*shortest_run(d[2:2 + n], d[2 + n:]))


from bisect import bisect_right

main()
