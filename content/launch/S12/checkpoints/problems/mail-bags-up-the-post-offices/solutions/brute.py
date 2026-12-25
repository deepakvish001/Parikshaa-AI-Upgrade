import sys
import functools

sys.setrecursionlimit(20000)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    up = data[2:n + 1]
    start = tuple(data[n + 1:])

    def moves(bags):
        for v in range(1, n):
            for t in range(1, min(k, bags[v]) + 1):
                after = list(bags)
                after[v] -= t
                after[up[v - 1] - 1] += t
                after[0] = 0
                yield tuple(after)

    @functools.lru_cache(maxsize=None)
    def wins(bags):
        return any(not wins(b) for b in moves(bags))

    print(sum(1 for b in moves((0,) + start[1:]) if not wins(b)))


main()
