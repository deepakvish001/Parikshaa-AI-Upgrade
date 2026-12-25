import sys


def count_plans(H, R, h):
    # h[i] is the hours of job i + 1. Return the number of plans modulo 10^9 + 7.
    M = 1000000007
    n = len(h)
    before = [0] * (n + 1)
    for i in range(n):
        before[i + 1] = before[i] + h[i]
    every = [0] * (n + 2)
    calm = [0] * (n + 2)
    every[1] = 1
    calm[1] = 1
    low = mid = 0
    normal, long_ = 1, 0
    for i in range(1, n + 1):
        while before[i] - before[low] > R:
            low += 1
        while before[i] - before[mid] > H:
            mid += 1
        normal = (every[i] - every[mid]) % M
        long_ = (every[mid] - every[low]) % M
        every[i + 1] = (every[i] + normal + long_) % M
        calm[i + 1] = (calm[i] + normal) % M  # viz: day
    return (normal + long_) % M


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, H, R = data[:3]
    print(count_plans(H, R, data[3:]))


main()
