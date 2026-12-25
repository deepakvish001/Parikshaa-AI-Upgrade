import sys


def earliest_minute(printers, k, m):
    # printers is a list of (t, c, r). Return the smallest minute with m gears.
    cycles = [(c * t + r, t, c) for t, c, r in sorted(printers)[:k]]

    def gears(minute):
        made = [minute // length * c + min(c, minute % length // t) for length, t, c in cycles]
        made.sort(reverse=True)
        return sum(made[:k])

    low = 0
    high = min((m + c - 1) // c * length for length, t, c in cycles)
    while high - low > 1:
        mid = (low + high) // 2
        total = gears(mid)  # viz: check
        if total >= m:
            high = mid
        else:
            low = mid
    return high


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[:3]
    printers = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(n)]
    print(earliest_minute(printers, k, m))


main()
