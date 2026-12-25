import sys


def trusted_stretches(n, k, a):
    # a[i] is the number of boxes sold on day i + 1. Return the number of trusted stretches.
    total = 0
    left = 0
    s = x = 0
    for right in range(n):
        s += a[right]  # viz: grow
        x ^= a[right]
        while s - x > k - 1 and left <= right:
            s -= a[left]  # viz: shrink
            x ^= a[left]
            left += 1
        total += right - left + 1  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    print(trusted_stretches(n, k, [int(v) for v in data[2:]]))


main()
