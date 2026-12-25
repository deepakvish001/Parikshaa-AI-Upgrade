import sys


def cheapest_turns(R, C, now, want, w):
    # now and want are lists of R strings, w has R-1 rows of C-1 costs. Return the cost.
    total = 0
    for i in range(R - 1):
        gap, sign = 0, 1
        for j in range(C - 1):
            gap += sign * ((now[i][j] == "U") - (want[i][j] == "U"))
            sign = -sign
            total += w[i][j] * abs(gap)  # viz: block
    return total


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    cost = [int(x) for x in data[2 + 2 * R:]]
    w = [cost[i * (C - 1):(i + 1) * (C - 1)] for i in range(R - 1)]
    print(cheapest_turns(R, C, data[2:2 + R], data[2 + R:2 + 2 * R], w))


main()
