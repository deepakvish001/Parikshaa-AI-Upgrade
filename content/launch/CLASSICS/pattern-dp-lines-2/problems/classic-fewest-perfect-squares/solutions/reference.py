import sys


def min_slabs(n):
    squares = [s * s for s in range(1, int(n**0.5) + 1)]
    best = [0] * (n + 1)
    for m in range(1, n + 1):
        low = 5
        for q in squares:
            if q > m:
                break
            if best[m - q] < low:
                low = best[m - q]
        best[m] = low + 1  # viz: fill
    return best[n]


def main():
    print(min_slabs(int(sys.stdin.read())))


main()
