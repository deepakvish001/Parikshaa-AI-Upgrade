import sys


def best_reading(power, m):
    # Return the largest value of (sum of a chosen set) modulo m.
    best = 0
    for p in sorted(power, reverse=True):
        if (best + p) % m > best:
            best = (best + p) % m
    return best

    def remainders(part):
        sums = [0]
        for p in part:
            sums += [(s + p) % m for s in sums]  # viz: rod
        return sums

    half = len(power) // 2
    first = remainders(power[:half])
    second = sorted(remainders(power[half:]))
    best = 0
    for a in first:
        at = bisect.bisect_left(second, m - a) - 1
        best = max(best, a + second[at])
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_reading(data[2:], data[1]))


import bisect

main()
