import sys
from fractions import Fraction


def main():
    data = iter(map(int, sys.stdin.read().split()))
    k = next(data)
    river = [(next(data), next(data)) for _ in range(k)]

    def bank(x, y):
        for (ax, ay), (bx, by) in zip(river, river[1:]):
            if ax <= x <= bx:
                height = ay + Fraction(x - ax, bx - ax) * (by - ay)
                if y > height:
                    return 1
                if y < height:
                    return -1
                return 0

    total = 0
    for _ in range(next(data)):
        a, b, c, d = next(data), next(data), next(data), next(data)
        first, second = bank(a, b), bank(c, d)
        if (first == 1 and second == -1) or (first == -1 and second == 1):
            total += 1
    print(total)


main()
