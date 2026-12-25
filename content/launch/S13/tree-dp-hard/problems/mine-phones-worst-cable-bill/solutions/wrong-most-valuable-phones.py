import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    a = data[2:2 + n]
    best = sorted(range(n), key=lambda i: -a[i])[:2 * m]
    below = [0] * (n + 1)
    for i in best:
        below[i + 1] = 1
    profit = sum(a[i] for i in best)
    for i in range(n, 1, -1):
        p, w = data[2 + n + 2 * (i - 2)], data[3 + n + 2 * (i - 2)]
        profit -= w * min(below[i], 2 * m - below[i])
        below[p] += below[i]
    print(profit)


main()
