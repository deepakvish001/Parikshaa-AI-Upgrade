import sys
from functools import lru_cache


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    shelves = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]

    def moves(pair):
        big, small = max(pair), min(pair)
        if small == 0:
            return
        for m in range(1, min(k, big // small) + 1):
            left = big - m * small
            yield m, (max(left, small), min(left, small))

    @lru_cache(maxsize=None)
    def wins(state):
        for i in range(len(state)):
            for _, after in moves(state[i]):
                if not wins(tuple(sorted(state[:i] + (after,) + state[i + 1:]))):
                    return True
        return False

    count, first = 0, (0, 0)
    for i in range(n):
        for m, after in moves(shelves[i]):
            state = shelves[:i] + [after] + shelves[i + 1:]
            if not wins(tuple(sorted((max(p), min(p)) for p in state))):
                if count == 0:
                    first = (i + 1, m)
                count += 1
    print(count, first[0], first[1])


main()
