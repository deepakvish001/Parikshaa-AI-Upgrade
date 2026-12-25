import sys


def least_checks(n, h, w):
    # w[0..n-1] are the past counts of the joints. Return the least bill or -1.
    if n > (1 << h):
        return -1
    before = [0] * (n + 1)
    for i, value in enumerate(w):
        before[i + 1] = before[i] + value
    big = 1 << 60
    old = [[0 if i == j else big for j in range(n)] for i in range(n)]
    for depth in range(1, min(h, n - 1) + 1):
        half = 1 << (depth - 1)
        new = [[0 if i == j else big for j in range(n)] for i in range(n)]
        cut = [[i] * n for i in range(n)]
        for size in range(2, min(2 * half, n) + 1):
            for i in range(n - size + 1):
                j = i + size - 1
                low = cut[i][j - 1]
                if low < j - half:
                    low = j - half
                high = cut[i + 1][j]
                if high > i + half - 1:
                    high = i + half - 1
                if high > j - 1:
                    high = j - 1
                if high > low + 1:
                    high = low + 1
                row = old[i]
                best, where = big, low
                for k in range(low, high + 1):
                    total = row[k] + old[k + 1][j]
                    if total < best:
                        best, where = total, k
                new[i][j] = best + before[j + 1] - before[i]  # viz: block
                cut[i][j] = where
        old = new
    return old[0][n - 1]


def main():
    data = sys.stdin.read().split()
    n, h = int(data[0]), int(data[1])
    w = [int(v) for v in data[2:]]
    print(least_checks(n, h, w))


main()
