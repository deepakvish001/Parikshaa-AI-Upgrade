import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, k = data[0], data[1], data[2]
    g = data[3:]
    from functools import lru_cache

    @lru_cache(maxsize=None)
    def go(i, taken, left):
        if left == 0:
            return 0
        if i == r * c:
            return -10**9
        if taken >> i & 1:
            return go(i + 1, taken, left)
        best = go(i + 1, taken, left)
        if i % c + 1 < c and not taken >> (i + 1) & 1:
            best = max(best, abs(g[i] - g[i + 1]) + go(i + 1, taken | 1 << (i + 1), left - 1))
        if i + c < r * c:
            best = max(best, abs(g[i] - g[i + c]) + go(i + 1, taken | 1 << (i + c), left - 1))
        return best

    print(max(-1, go(0, 0, k)))


main()
