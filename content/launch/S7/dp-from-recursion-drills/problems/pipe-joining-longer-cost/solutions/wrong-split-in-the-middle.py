import sys


def least_labour(n, lengths):
    # Always makes the last join the most balanced one, and repeats that inside each half.
    total = [0]
    for x in lengths:
        total.append(total[-1] + x)

    def solve(i, j):
        if j - i <= 1:
            return 0
        k = min(range(i + 1, j), key=lambda k: max(total[k] - total[i], total[j] - total[k]))
        return solve(i, k) + solve(k, j) + max(total[k] - total[i], total[j] - total[k])

    return solve(0, n)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(least_labour(data[0], data[1:]))


main()
