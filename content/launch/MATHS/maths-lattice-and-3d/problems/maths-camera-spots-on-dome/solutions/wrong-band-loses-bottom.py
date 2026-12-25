import sys


def count_spots(R, queries):
    # queries[i] = (lo, hi). Return one count per query.
    top = 2 * R
    spf = list(range(top + 1))
    for p in range(int(top ** 0.5), 1, -1):
        spf[p * p::p] = [p] * len(range(p * p, top + 1, p))
    ring = [0] * (R + 1)
    for z in range(R + 1):
        a, b = R - z, R + z
        ways = 1
        if a:
            powers = {}
            for m in (a, b):
                while m > 1:
                    p = spf[m]
                    powers[p] = powers.get(p, 0) + 1
                    m //= p
            ways = 4
            for p, e in powers.items():
                if p % 4 == 1:
                    ways *= e + 1
                elif p % 4 == 3 and e % 2:
                    ways = 0
                    break
        ring[z] = ways  # viz: ring
    below = [0] * (2 * R + 2)
    for z in range(-R, R + 1):
        below[z + R + 1] = below[z + R] + ring[abs(z)]
    return [below[hi + R + 1] - below[lo + R + 1] for lo, hi in queries]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    R, q = data[0], data[1]
    queries = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(q)]
    print(*count_spots(R, queries), sep="\n")


main()
