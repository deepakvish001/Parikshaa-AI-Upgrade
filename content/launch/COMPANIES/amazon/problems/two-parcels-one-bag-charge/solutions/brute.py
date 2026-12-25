import sys


def main():
    from functools import lru_cache
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]

    @lru_cache(None)
    def best(mask):
        if mask == 0:
            return 0
        i = 0
        while not mask >> i & 1:
            i += 1
        rest = mask & ~(1 << i)
        res = w[i] + best(rest)
        for j in range(i + 1, n):
            if rest >> j & 1 and w[i] + w[j] <= limit:
                res = min(res, max(w[i], w[j]) + best(rest & ~(1 << j)))
        return res

    print(best((1 << n) - 1))


main()
