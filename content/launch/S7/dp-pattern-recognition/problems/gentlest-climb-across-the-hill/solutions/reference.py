import sys


def least_climb(h):
    cost = [10**18] * len(h[0])
    for i in range(len(h)):
        for j in range(len(h[0])):
            if i == 0 and j == 0:
                cost[j] = 0
                continue
            above = cost[j] + max(0, h[i][j] - h[i - 1][j]) if i else 10**18
            left = cost[j - 1] + max(0, h[i][j] - h[i][j - 1]) if j else 10**18
            cost[j] = min(above, left)  # viz: cell
    return cost[-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[0], data[1]
    print(least_climb([data[2 + i * c:2 + (i + 1) * c] for i in range(r)]))


main()
