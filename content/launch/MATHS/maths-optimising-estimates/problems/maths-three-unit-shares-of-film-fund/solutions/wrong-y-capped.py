import sys


def unit_shares(p, q):
    count, best = 0, 0
    for x in range(q // p + 1, (3 * q - 1) // p + 1):
        n, d = p * x - q, q * x
        for y in range(max(x + 1, d // n + 1), min(2000, (2 * d - 1) // n) + 1):
            over = n * y - d
            if d * y % over == 0:  # viz: pair
                z = d * y // over
                count += 1
                if best == 0 or z < best:
                    best = z
    return count, best


def main():
    p, q = map(int, sys.stdin.read().split())
    print(*unit_shares(p, q))


main()
