import sys


def count_trips(n, s, m):
    mod = 1000000007
    limit = 80
    diff = [[0] * n for _ in range(limit + 1)]
    pairs = [(step, diff[step]) for step in range(1, limit + 1)]
    direct = [0] * n
    ways = [0] * n
    for i in range(n):
        total = direct[i] + (i == 0)
        for step, row in pairs:
            if step > i:
                value = row[i]
            else:
                value = (row[i] + row[i - step]) % mod
                row[i] = value
            total += value
        ways[i] = total % mod  # viz: here
        if i == n - 1:
            break
        step = s[i]
        last = min(m[i], (n - 1 - i) // step)
        if not last or not ways[i]:
            continue
        add = ways[i]
        if step <= limit:
            row = diff[step]
            row[i + step] = (row[i + step] + add) % mod
            end = i + (last + 1) * step
            if end < n:
                row[end] = (row[end] - add) % mod
        else:
            for at in range(i + step, i + last * step + 1, step):
                direct[at] += add
    return ways[n - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(count_trips(n, data[1::2], data[2::2]))


main()
