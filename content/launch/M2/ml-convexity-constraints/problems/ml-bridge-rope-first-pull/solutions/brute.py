import sys


def first_pull(x, y):
    for i in range(1, len(x) - 1):
        g1, g2 = x[i] - x[i - 1], x[i + 1] - x[i]
        r1, r2 = y[i] - y[i - 1], y[i + 1] - y[i]
        over = r1 * g2 - r2 * g1
        if over > 0:
            return i, over / (g1 * g2)
    return -1, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        x = [int(v) for v in data[at + 1:at + 1 + n]]
        y = [int(v) for v in data[at + 1 + n:at + 1 + 2 * n]]
        at += 1 + 2 * n
        i, drop = first_pull(x, y)
        print("%d %.9f" % (i, drop))


main()
