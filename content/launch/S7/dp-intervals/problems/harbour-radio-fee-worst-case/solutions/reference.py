import sys


def worst_fee(f):
    n = len(f)
    cost = [[0] * (n + 2) for _ in range(n + 2)]
    # cost[i][j] for boats i .. j (counting from 1); empty ranges cost 0
    for i in range(n, 0, -1):
        for j in range(i, n + 1):
            low = 10 ** 9
            for k in range(i, j + 1):
                left = cost[i][k - 1]
                right = cost[k + 1][j]
                value = f[k - 1] + (left if left > right else right)
                if value < low:
                    low = value
            cost[i][j] = low  # viz: range
    return cost[1][n]


def main():
    data = sys.stdin.read().split()
    print(worst_fee([int(x) for x in data[1:]]))


main()
