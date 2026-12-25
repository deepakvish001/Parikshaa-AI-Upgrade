import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    for t in range(data[0]):
        n, a, b, c, d, e, f = data[1 + 7 * t:8 + 7 * t]
        total = 0
        for x in range(n + 1):
            p, q = a * x + b, d * x + e
            top = max(p // c, q // f)
            bottom = min(-((-p) // c), -((-q) // f))
            total += top - bottom + 1
        print(total)


main()
