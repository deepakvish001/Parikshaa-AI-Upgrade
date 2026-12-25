import sys
from fractions import Fraction


def main():
    n, budget, *v = map(int, sys.stdin.read().split())
    bays = [v[3 * i:3 * i + 3] for i in range(n)]

    def cost(x):
        return sum(r * max(0, abs(x - p) - g) for p, g, r in bays)

    low = min(p - g for p, g, r in bays) - 1
    high = max(p + g for p, g, r in bays) + 1
    slope = sum(r for p, g, r in bays)
    found, total = False, Fraction(0)
    for x in (low, high):
        f = cost(x)
        if f <= budget:
            found = True
            total += Fraction(budget - f, slope)
    for x in range(low, high):
        a, b = cost(x), cost(x + 1)
        if a <= budget and b <= budget:
            total += 1
            found = True
        elif a <= budget:
            total += Fraction(budget - a, b - a)
            found = True
        elif b <= budget:
            total += Fraction(budget - b, a - b)
            found = True
    print("%.9f" % float(total) if found else -1)


main()
