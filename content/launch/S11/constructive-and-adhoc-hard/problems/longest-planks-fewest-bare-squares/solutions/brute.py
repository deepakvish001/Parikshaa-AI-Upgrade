import sys
from functools import lru_cache


def solve(n, m, k):
    cells = n * m

    def plank(at, step, mask):
        bits = 0
        for i in range(k):
            bits |= 1 << (at + i * step)
        return None if bits & mask else bits

    def choices(mask):
        at = 0
        while mask >> at & 1:
            at += 1
        yield mask | 1 << at, 0, None, None
        r, c = divmod(at, m)
        if c + k <= m:
            bits = plank(at, 1, mask)
            if bits is not None:
                yield mask | bits, 1, bits, '-'
        if r + k <= n:
            bits = plank(at, m, mask)
            if bits is not None:
                yield mask | bits, 1, bits, '|'

    @lru_cache(maxsize=None)
    def best(mask):
        if mask == (1 << cells) - 1:
            return 0
        return max(gain + best(new) for new, gain, _, _ in choices(mask))

    grid = ['.'] * cells
    mask = 0
    while mask != (1 << cells) - 1:
        for new, gain, bits, mark in choices(mask):
            if gain + best(new) == best(mask):
                if bits:
                    for i in range(cells):
                        if bits >> i & 1:
                            grid[i] = mark
                mask = new
                break
    return [''.join(grid[i * m:(i + 1) * m]) for i in range(n)]


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        for row in solve(*data[1 + 3 * i:4 + 3 * i]):
            print(row)


main()
