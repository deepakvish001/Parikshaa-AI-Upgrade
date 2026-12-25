import sys


def fewest_arrivals(n, x, y, low, high):
    # low[i], high[i] is the range of day i (0-based). Return the smallest arrivals, or -1.
    lo, hi = low[:], high[:]
    for i in range(n):
        for j in range(i + 1, n):
            a = low[j] - (j - i) * x
            if a > lo[i]:
                lo[i] = a
            b = high[j] + (j - i) * y
            if b < hi[i]:
                hi[i] = b
    if any(lo[i] > hi[i] for i in range(n)):
        return -1
    count, total = hi[0], 0
    for i in range(1, n):
        after = min(max(count, lo[i]), hi[i])  # viz: day
        total += max(0, after - count)
        count = after
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, x, y = data[:3]
    print(fewest_arrivals(n, x, y, data[3::2], data[4::2]))


main()
