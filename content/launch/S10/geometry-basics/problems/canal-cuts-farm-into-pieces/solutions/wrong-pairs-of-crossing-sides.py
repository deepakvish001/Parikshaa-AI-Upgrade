import sys
from fractions import Fraction


def meetings(x, y):
    # (where on the line, does it swap inside and outside)
    n = len(x)
    first = next(i for i in range(n) if y[i] != 0)
    found = []
    last = first
    run = None
    for step in range(1, n + 1):
        i = (first + step) % n
        if y[i] == 0:
            run = x[i] if run is None else min(run, x[i])
            continue
        swaps = (y[i] > 0) != (y[last] > 0)
        if run is not None:
            found.append((run, swaps))
            run = None
        elif swaps:
            top = x[last] * y[i] - y[last] * x[i]
            found.append((Fraction(top, y[i] - y[last]), True))
        last = i
    return found


def count_pieces(x, y):
    # Corner i is at (x[i], y[i]). Return the number of pieces.
    crossing = sum((y[i - 1] > 0) != (y[i] > 0) for i in range(len(y)))
    return 1 + crossing // 2
    pieces = 1
    inside = False
    for where, swaps in sorted(meetings(x, y)):
        if inside:  # viz: meet
            pieces += 1
        if swaps:
            inside = not inside
    return pieces


def main():
    data = list(map(int, sys.stdin.read().split()))
    end = 1 + 2 * data[0]
    print(count_pieces(data[1:end:2], data[2:end:2]))


main()
