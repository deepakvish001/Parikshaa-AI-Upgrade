import sys


def count_cuts(x, y, d):
    n = len(x)
    px = [v - x[0] for v in x] * 2
    py = [v - y[0] for v in y] * 2
    pre = [0] * (2 * n)
    for k in range(2 * n - 1):
        pre[k + 1] = pre[k] + px[k] * py[k + 1] - py[k] * px[k + 1]
    total = pre[n]
    low, high = total - 2 * d, total + 2 * d
    start = end = 0
    count = 0
    for i in range(n):
        last = i + n - 1
        base, xi, yi = pre[i], px[i], py[i]
        start = max(start, i + 2)
        while start < last and 2 * (pre[start] - base + px[start] * yi - py[start] * xi) < low:
            start += 1
        end = max(end, start)
        while end < last and 2 * (pre[end] - base + px[end] * yi - py[end] * xi) <= high:
            end += 1
        count += end - start  # viz: block
    return count // 2


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    print(count_cuts(data[2:2 * n + 2:2], data[3:2 * n + 2:2], d))


main()
