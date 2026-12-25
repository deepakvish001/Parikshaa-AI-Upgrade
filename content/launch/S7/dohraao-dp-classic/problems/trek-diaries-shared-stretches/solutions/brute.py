import sys


def main():
    data = sys.stdin.read().split()
    k, a, b = int(data[0]), data[1], data[2]
    from functools import lru_cache
    @lru_cache(maxsize=None)
    def go(i, j):
        if i == len(a) or j == len(b):
            return 0
        best = max(go(i + 1, j), go(i, j + 1))
        t = 0
        while i + t < len(a) and j + t < len(b) and a[i + t] == b[j + t]:
            t += 1
            if t >= k:
                best = max(best, t + go(i + t, j + t))
        return best
    print(go(0, 0))


main()
