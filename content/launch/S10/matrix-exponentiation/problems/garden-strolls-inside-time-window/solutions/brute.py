import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, q = data[0], data[1]
    ways = [data[2 + i * k: 2 + (i + 1) * k] for i in range(k)]
    at = 2 + k * k
    mod = 1000000007
    for _ in range(q):
        s, t, lo, hi = data[at:at + 4]
        at += 4
        row = [0] * k
        row[s - 1] = 1
        total = 0
        for minute in range(hi + 1):
            if minute >= lo:
                total += row[t - 1]
            row = [sum(row[i] * ways[i][j] for i in range(k)) % mod for j in range(k)]
        print(total % mod)


main()
