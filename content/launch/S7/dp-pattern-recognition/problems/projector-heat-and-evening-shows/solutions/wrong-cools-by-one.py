import sys


def max_earning(pay, k):
    none = -10**12
    best = [0] + [none] * k
    for money in pay:
        after = [none] * (k + 1)
        for heat in range(k + 1):
            cool = max(0, heat - 1)
            after[cool] = max(after[cool], best[heat])
            if heat < k:
                after[heat + 1] = max(after[heat + 1], best[heat] + money)
        best = after  # viz: day
    return max(best)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(max_earning(data[2:], data[1]))


main()
