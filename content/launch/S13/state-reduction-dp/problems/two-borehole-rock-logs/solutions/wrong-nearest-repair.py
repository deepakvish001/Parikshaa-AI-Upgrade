import sys


def main():
    data = sys.stdin.read().split()
    n, m, change, first, step, limit = [int(x) for x in data[:6]]
    a, b = data[6], data[7]
    i = j = cost = 0

    def same(i, j):
        k = 0
        while i + k < n and j + k < m and a[i + k] == b[j + k] and k < 50:
            k += 1
        return k

    while cost <= limit:
        while i < n and j < m and a[i] == b[j]:
            i += 1
            j += 1
        if i == n or j == m:
            break
        options = [(same(i + 1, j + 1) + 1, -change, i + 1, j + 1)]
        for size in range(1, 30):
            price = first + step * size
            if i + size <= n:
                options.append((same(i + size, j), -price, i + size, j))
            if j + size <= m:
                options.append((same(i, j + size), -price, i, j + size))
        _, price, i, j = max(options)
        cost -= price
    rest = (n - i) + (m - j)
    if rest:
        cost += first + step * rest
    print(cost if cost <= limit else -1)


main()
