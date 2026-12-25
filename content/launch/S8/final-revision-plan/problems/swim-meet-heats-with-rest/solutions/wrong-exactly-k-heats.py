import sys


def best_points(p, r, k):
    # Return the largest total with at most k heats and the rest after each.
    n = len(p)
    jump = [min(n, i + r[i] + 1) for i in range(n)]
    fewer = [0] * (n + 1)
    for swims in range(1, k + 1):
        row = [-(10 ** 18)] * (n + 1)
        for i in range(n - 1, -1, -1):
            swim = p[i] + fewer[jump[i]]
            row[i] = swim if swim > row[i + 1] else row[i + 1]  # viz: heat
        fewer = row
    return fewer[0]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_points(data[2::2], data[3::2], data[1]))


main()
