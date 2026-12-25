import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    d = data[2:2 + n]
    c = data[2 + n:2 + 2 * n]
    w = data[2 + 2 * n:2 + 3 * n]
    need = [0] * n
    above = [0] * n
    at = 2 + 3 * n
    for _ in range(m):
        u, v = data[at] - 1, data[at + 1] - 1
        at += 2
        need[v] |= 1 << u
        above[u] |= 1 << v
    big = 10**18
    best = [big] * (1 << n)
    best[0] = 0
    for mask in range(1, 1 << n):
        clock = sum(d[i] for i in range(n) if mask >> i & 1)
        for i in range(n):
            if not mask >> i & 1:
                continue
            rest = mask ^ (1 << i)
            if need[i] & rest != need[i] or above[i] & rest:
                continue
            fine = w[i] * max(0, clock - c[i])
            best[mask] = min(best[mask], max(best[rest], fine))
    print(best[-1])


main()
