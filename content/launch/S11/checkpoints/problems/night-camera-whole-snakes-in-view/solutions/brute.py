import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c, d = data[:3]
    snakes = [data[3 + 4 * i:7 + 4 * i] for i in range(n)]
    best = 0
    for x1, y1, x2, y2 in snakes:
        for sx, sy in ((x1, y1), (x2, y2)):
            ex, ey = sx * c - sy * d, sx * d + sy * c
            seen = 0
            for a, b, p, q in snakes:
                if sx * b - sy * a >= 0 and ex * b - ey * a <= 0 and sx * q - sy * p >= 0 and ex * q - ey * p <= 0:
                    seen += 1
            best = max(best, seen)
    print(best)


main()
