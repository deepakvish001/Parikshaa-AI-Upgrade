import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    a = data[2:2 + n]
    b = data[2 + n:2 + n + m]
    w = data[2 + n + m:]
    if max(a) > m or max(b) > n:
        print(-1)
        return
    row = [0] * n
    col = [0] * m
    best = [10**9]

    def go(k, paid):
        if paid >= best[0]:
            return
        if k == n * m:
            if all(row[i] >= a[i] for i in range(n)) and all(col[j] >= b[j] for j in range(m)):
                best[0] = paid
            return
        i, j = divmod(k, m)
        row[i] += 1
        col[j] += 1
        go(k + 1, paid + w[k])
        row[i] -= 1
        col[j] -= 1
        if row[i] + (m - j - 1) >= a[i] and col[j] + (n - i - 1) >= b[j]:
            go(k + 1, paid)

    go(0, 0)
    print(best[0])


main()
