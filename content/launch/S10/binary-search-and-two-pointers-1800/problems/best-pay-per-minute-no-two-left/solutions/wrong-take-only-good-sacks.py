import sys


def best_rate(n, w, t):
    low, high = 0, 1000000
    while low < high:
        mid = (low + high + 1) // 2
        best, skipped = 0, False
        for i in range(n):
            score = 100 * w[i] - mid * t[i]
            if score >= 0 or skipped or n == 1:
                best += score
                skipped = False
            else:
                skipped = True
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
