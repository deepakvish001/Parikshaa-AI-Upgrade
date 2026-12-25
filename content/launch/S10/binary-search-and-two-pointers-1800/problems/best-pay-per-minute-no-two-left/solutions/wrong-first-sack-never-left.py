import sys


def best_rate(n, w, t):
    low, high = 0, 1000000
    while low < high:
        mid = (low + high + 1) // 2
        carried = 100 * w[0] - mid * t[0]
        left = -10**18 if n > 1 else carried
        for money, minutes in zip(w[1:], t[1:]):
            score = 100 * money - mid * minutes
            carried, left = (carried if carried > left else left) + score, carried
        best = carried if carried > left else left
        if best >= 0:  # viz: test
            low = mid
        else:
            high = mid - 1
    return low


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    print(best_rate(n, data[1:n + 1], data[n + 1:]))


main()
