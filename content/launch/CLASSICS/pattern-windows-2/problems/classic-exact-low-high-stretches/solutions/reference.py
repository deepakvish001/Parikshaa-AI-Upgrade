import sys


def count_stretches(a, lo, hi):
    # Return the number of stretches with smallest lo and largest hi.
    bad = -1
    at_lo = -1
    at_hi = -1
    total = 0
    for i, v in enumerate(a):
        if v < lo or v > hi:
            bad = i
        if v == lo:
            at_lo = i
        if v == hi:
            at_hi = i
        ways = max(0, min(at_lo, at_hi) - bad)
        total += ways  # viz: end
    return total


def main():
    data = sys.stdin.read().split()
    n, lo, hi = int(data[0]), int(data[1]), int(data[2])
    a = [int(v) for v in data[3:3 + n]]
    print(count_stretches(a, lo, hi))


main()
