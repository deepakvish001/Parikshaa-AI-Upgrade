import sys


def least_welding(n, m, size):
    # size[0..n-1] are the piece lengths. Return the least welding cost.
    before = [0] * (n + 1)
    for i, value in enumerate(size):
        before[i + 1] = before[i] + value
    block = [[0] * n for _ in range(n)]
    cut = [[i] * n for i in range(n)]
    for i in range(n - 2, -1, -1):
        row, row_cut, below = block[i], cut[i], cut[i + 1]
        for j in range(i + 1, n):
            low = row_cut[j - 1]
            high = below[j] if below[j] < j - 1 else j - 1
            best, where = 1 << 60, low
            for k in range(low, high + 1):
                total = row[k] + block[k + 1][j]
                if total < best:
                    best, where = total, k
            row[j] = best + before[j + 1] - before[i]  # viz: block
            row_cut[j] = where
    old = [0] + block[0]
    last = [0] * (n + 2)
    for t in range(2, m + 1):
        new = [0] * (n + 1)
        now = [0] * (n + 2)
        now[n + 1] = n - 1
        for j in range(n, t - 1, -1):
            low = max(last[j], t - 1)
            high = min(now[j + 1], j - 1, low + 1)
            best, where = 1 << 60, low
            for i in range(low, high + 1):
                total = old[i] + block[i][j - 1]
                if total < best:
                    best, where = total, i
            new[j] = best
            now[j] = where
        old, last = new, now
    return old[n]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    size = [int(v) for v in data[2:]]
    print(least_welding(n, m, size))


main()
