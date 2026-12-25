import sys
from functools import lru_cache


def solve(rows, cols):
    full = (1 << (rows * cols)) - 1

    @lru_cache(maxsize=None)
    def rest(mask):
        if mask == full:
            return 0
        cell = 0
        while mask >> cell & 1:
            cell += 1
        r, c = divmod(cell, cols)
        best = rows * cols
        side = 1
        while r + side <= rows and c + side <= cols:
            square = 0
            for i in range(r, r + side):
                for j in range(c, c + side):
                    square |= 1 << (i * cols + j)
            if square & mask == 0:
                best = min(best, 1 + rest(mask | square))
            side += 1
        return best

    return rest(0)


def main():
    data = list(map(int, sys.stdin.read().split()))
    for k in range(data[0]):
        print(solve(data[2 * k + 1], data[2 * k + 2]))


main()
