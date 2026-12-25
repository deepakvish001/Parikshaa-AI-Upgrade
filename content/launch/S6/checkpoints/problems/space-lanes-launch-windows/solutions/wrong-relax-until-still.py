import sys


def main():
    d = sys.stdin.read().split()
    n, m = int(d[0]), int(d[1])
    lanes = [tuple(int(x) for x in d[2 + 4 * i:6 + 4 * i]) for i in range(m)]
    inf = 10**18
    best = [inf] * (n + 1)
    best[1] = 0
    changed = True
    while changed:
        changed = False
        for u, v, t, p in lanes:
            for a, b in ((u, v), (v, u)):
                if best[a] < inf:
                    go = best[a]
                    while go % p:
                        go += p - go % p
                    if go + t < best[b]:
                        best[b] = go + t
                        changed = True
    print(best[n] if best[n] < inf else -1)


main()
