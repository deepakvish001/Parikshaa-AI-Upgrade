import sys
import bisect


def longest_nest(L, x, y):
    # Peg i is at (x[i], y[i]). Return the length of the longest nest.
    # Two different fractions here differ by at least 1e-18, so scaling by 2**62 keeps their order.
    keys = sorted(((u << 62) // v, -(((L - u) << 62) // v)) for u, v in zip(x, y))
    tails = []
    for _, minus in keys:
        value = -minus
        at = bisect.bisect_left(tails, value)
        tails[at:at + 1] = [value]  # viz: place
    return len(tails)


def main():
    data = sys.stdin.read().split()
    n, L = int(data[0]), int(data[1])
    x = [int(v) for v in data[2:2 + 2 * n:2]]
    y = [int(v) for v in data[3:3 + 2 * n:2]]
    print(longest_nest(L, x, y))


main()
