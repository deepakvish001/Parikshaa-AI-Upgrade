import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    gain, km = data[3:3 + n], data[3 + n:3 + 2 * n]
    rest = data[3 + 2 * n:]
    rules = [(rest[2 * i] - 1, rest[2 * i + 1] - 1) for i in range(m)]
    grants = rest[2 * m:]
    best = [0] * q
    for mask in range(1 << n):
        if any(mask >> u & 1 and not mask >> v & 1 for u, v in rules):
            continue
        money = sum(gain[i] for i in range(n) if mask >> i & 1)
        length = sum(km[i] for i in range(n) if mask >> i & 1)
        for i in range(q):
            best[i] = max(best[i], money + length * grants[i])
    print(*best)


main()
