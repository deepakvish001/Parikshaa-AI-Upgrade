import sys


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    r = [int(x) for x in data[2 + n:]]
    big = 10 ** 9
    best = [big] * (1 << n)
    best[0] = 0
    for mask in range(1, 1 << n):
        i = 0
        while not mask >> i & 1:
            i += 1
        if r[i]:
            best[mask] = min(best[mask], 1 + best[mask ^ (1 << i)])
        for j in range(i + 1, n):
            if mask >> j & 1 and (r[i] or r[j]) and w[i] + w[j] <= limit:
                best[mask] = min(best[mask], 1 + best[mask ^ (1 << i) ^ (1 << j)])
    print(best[-1] if best[-1] < big else -1)


main()
