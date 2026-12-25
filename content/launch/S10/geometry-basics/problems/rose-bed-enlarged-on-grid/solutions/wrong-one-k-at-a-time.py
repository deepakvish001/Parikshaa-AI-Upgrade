import sys
import math


def smallest_scale(m, x, y):
    # Corner i is at (x[i], y[i]). Return the smallest k.
    twice = 0
    border = 0
    for i in range(len(x)):
        twice += x[i - 1] * y[i] - y[i - 1] * x[i]
        border += math.gcd(x[i] - x[i - 1], y[i] - y[i - 1])
    twice = abs(twice)
    k = 1
    while (twice * k * k - border * k) // 2 + 1 < m:
        k += 1
    return k
    low, high = 1, 3 * 10**9
    while low < high:
        mid = (low + high) // 2
        roses = (twice * mid * mid - border * mid) // 2 + 1  # viz: try
        if roses >= m:
            high = mid
        else:
            low = mid + 1
    return low


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(smallest_scale(d[1], d[2::2], d[3::2]))


main()
