import sys


def longest_strip(rolls, k, w):
    # Return the largest length L (a float), or 0.
    low, high = 0.0, 0.0
    for i, a in enumerate(rolls):
        high = max(high, float(a))  # viz: roll
    high = float(min(rolls))
    sums = [a + w for a in rolls]
    for _ in range(100):
        mid = (low + high) / 2
        step = mid + w
        if sum([int(s / step) for s in sums]) >= k:
            low = mid
        else:
            high = mid
    return low  # viz: done


def main():
    data = sys.stdin.read().split()
    n, k, w = int(data[0]), int(data[1]), int(data[2])
    rolls = [int(x) for x in data[3:3 + n]]
    print("%.9f" % longest_strip(rolls, k, w))


main()
