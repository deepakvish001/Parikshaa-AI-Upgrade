import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    roads = [data[2 + 5 * i:7 + 5 * i] for i in range(m)]
    best = [10**18] * (n + 1)
    best[1] = 0
    changed = True
    while changed:
        changed = False
        for u, v, t, f, p in roads:
            now = best[u]
            if now == 10**18:
                continue
            leave = f
            if now > f:
                leave = now if (now - f) % p == 0 else now + p - (now - f) % p
            if leave + t < best[v]:
                best[v] = leave + t
                changed = True
    print(-1 if best[n] == 10**18 else best[n])


main()
