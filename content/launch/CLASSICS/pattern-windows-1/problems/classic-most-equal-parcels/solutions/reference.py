import sys


def most_equal(w, k):
    # Return the largest number of parcels that can have the same weight.
    w = sorted(w)
    left = 0
    total = 0
    best = 0
    for right, value in enumerate(w):
        total += value
        while value * (right - left + 1) - total > k:
            total -= w[left]
            left += 1
        best = max(best, right - left + 1)  # viz: grow
    return best


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    print(most_equal([int(x) for x in data[2:]], k))


main()
