import sys


def times(x, y):
    cols = list(zip(*y))
    return [[sum(a * b for a, b in zip(row, col)) % 1000000007 for col in cols] for row in x]


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, q = data[0], data[1]
    ways = [data[2 + i * k: 2 + (i + 1) * k] for i in range(k)]
    big = [ways[i] + [int(i == j) for j in range(k)] for i in range(k)]
    big += [[0] * k + [int(i == j) for j in range(k)] for i in range(k)]
    at = 2 + k * k
    for _ in range(q):
        s, t, lo, hi = data[at:at + 4]
        at += 4
        found = []
        for length in (hi + 1, lo):
            result = [[int(i == j) for j in range(2 * k)] for i in range(2 * k)]
            base = big
            while length:
                if length & 1:
                    result = times(result, base)
                base = times(base, base)
                length >>= 1
            found.append(result[s - 1][k + t - 1])
        print((found[0] - found[1]) % 1000000007)


main()
