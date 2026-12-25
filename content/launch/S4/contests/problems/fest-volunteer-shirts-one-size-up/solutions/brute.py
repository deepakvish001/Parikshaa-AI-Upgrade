import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k = data[0]
    a, b = data[1:k + 1], data[k + 1:2 * k + 1]
    memo = {}

    def best(i, waiting):
        if i == k:
            return 0
        if (i, waiting) in memo:
            return memo[(i, waiting)]
        top = 0
        for older in range(min(waiting, b[i]) + 1):
            for own in range(min(a[i], b[i] - older) + 1):
                for send in range(a[i] - own + 1):
                    top = max(top, older + own + best(i + 1, send))
        memo[(i, waiting)] = top
        return top

    print(best(0, 0))


main()
