import sys


def cheapest(poly):
    if len(poly) < 3:
        return 0
    if len(poly) == 3:
        return poly[0] * poly[1] * poly[2]
    best = None
    for i in range(len(poly)):
        ear = poly[i - 1] * poly[i] * poly[(i + 1) % len(poly)]
        total = ear + cheapest(poly[:i] + poly[i + 1:])
        if best is None or total < best:
            best = total
    return best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(cheapest(data[1:]))


main()
