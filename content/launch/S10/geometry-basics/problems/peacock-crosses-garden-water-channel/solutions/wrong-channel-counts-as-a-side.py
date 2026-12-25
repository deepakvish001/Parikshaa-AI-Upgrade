import sys


def count_crossings(ax, ay, bx, by, x, y):
    # A-B is the channel, (x[i], y[i]) the walk. Return the number of side changes.
    dx, dy = bx - ax, by - ay
    total = 0
    last = 0
    for i in range(len(x)):
        c = dx * (y[i] - ay) - dy * (x[i] - ax)
        side = 1 if c >= 0 else -1
        if side != 0:
            total += 1 if last * side < 0 else 0
            last = side  # viz: step
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    ax, ay, bx, by, n = data[:5]
    print(count_crossings(ax, ay, bx, by, data[5:5 + 2 * n:2], data[6:6 + 2 * n:2]))


main()
