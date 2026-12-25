import sys
from fractions import Fraction


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, need = data[0], data[1]
    chests = [tuple(data[2 + 3 * i : 5 + 3 * i]) for i in range(n)]
    best = Fraction(0) if n == 1 else None
    for i in range(n):
        for j in range(i):
            dx = chests[i][0] - chests[j][0]
            dy = chests[i][1] - chests[j][1]
            across = sorted((dx * y - dy * x, g) for x, y, g in chests)
            for a in range(n):
                got = 0
                for b in range(a, n):
                    got += across[b][1]
                    if got >= need:
                        width = Fraction((across[b][0] - across[a][0]) ** 2, dx * dx + dy * dy)
                        if best is None or width < best:
                            best = width
                        break
    print(best.numerator, best.denominator)


main()
