import sys


def count_bunds(m, x, y):
    # Stone i is at (x[i], y[i]). Return the number of fair bunds.
    n = len(x)
    px = [v - x[0] for v in x]
    py = [v - y[0] for v in y]
    pre = [0] * n
    for k in range(1, n):
        pre[k] = pre[k - 1] + px[k - 1] * py[k] - py[k - 1] * px[k]
    if pre[n - 1] < 0:
        px.reverse()
        py.reverse()
        return count_bunds(m, px, py)
    whole = pre[n - 1]

    def part(i, j):
        return pre[j] - pre[i] + px[j] * py[i] - py[j] * px[i]

    good = 0
    low = high = 0
    for i in range(n):
        low = max(low, i + 1)
        while low < n and part(i, low) < m:
            low += 1
        high = max(high, i + 1)
        while high < n and part(i, high) <= whole - m:
            high += 1
        good += max(0, high - low)  # viz: range
    return good


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    end = 2 + 2 * n
    print(count_bunds(m, data[2:end:2], data[3:end:2]))


main()
