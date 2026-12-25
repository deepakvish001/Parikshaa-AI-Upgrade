import sys
from functools import lru_cache


def main():
    data = sys.stdin.read().split()
    k, a, b = int(data[0]), data[1], data[2]

    @lru_cache(maxsize=None)
    def best(i, j, need):
        if need == 0:
            return ""
        if len(a) - i + len(b) - j < need:
            return None
        options = []
        if i < len(a):
            options.append(best(i + 1, j, need))
            rest = best(i + 1, j, need - 1)
            if rest is not None:
                options.append(a[i] + rest)
        if j < len(b):
            options.append(best(i, j + 1, need))
            rest = best(i, j + 1, need - 1)
            if rest is not None:
                options.append(b[j] + rest)
        return max(x for x in options if x is not None)

    print(best(0, 0, k))


main()
