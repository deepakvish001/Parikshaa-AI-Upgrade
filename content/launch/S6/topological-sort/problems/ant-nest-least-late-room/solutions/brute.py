import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = [int(x) for x in data[2:2 + n]]
    d = [int(x) for x in data[2 + n:2 + 2 * n]]
    rest = data[2 + 2 * n:]
    need = [0] * n
    for i in range(m):
        need[int(rest[2 * i + 1]) - 1] |= 1 << (int(rest[2 * i]) - 1)
    best = [None] * (1 << n)
    best[0] = 0
    for mask in range(1 << n):
        if best[mask] is None:
            continue
        hour = sum(t[i] for i in range(n) if mask >> i & 1)
        for i in range(n):
            if not mask >> i & 1 and need[i] & mask == need[i]:
                value = max(best[mask], hour + t[i] - d[i])
                key = mask | 1 << i
                if best[key] is None or value < best[key]:
                    best[key] = value
    print(-1 if best[-1] is None else best[-1])


main()
