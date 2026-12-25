import sys
from bisect import bisect_left


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q = data[:3]
    cut = 3 + 3 * m
    tunnels = sorted(zip(data[3:cut:3], data[4:cut:3], data[5:cut:3]))
    asked = {}
    for j, c in enumerate(data[cut::2]):
        asked.setdefault(c, []).append(j)
    ks = data[cut + 1::2]
    out = [-1] * q
    calm = {1: []}
    blast = {1: []}
    at = 0
    for u in range(1, n + 1):
        if u not in calm:
            while at < m and tunnels[at][0] == u:
                at += 1
            continue
        for j in asked.get(u, []):
            row = blast[u]
            out[j] = row[len(row) - ks[j]] if ks[j] <= len(row) else 0
        while at < m and tunnels[at][0] == u:
            _, v, w = tunnels[at]
            at += 1
            if v not in blast or calm[u][::-1] < blast[v][::-1]:
                blast[v] = calm[u]
            for best in (calm, blast):
                now = best[u][:]
                now.insert(bisect_left(now, w), w)
                if v not in best or now[::-1] < best[v][::-1]:
                    best[v] = now
        del calm[u], blast[u]
    print(*out, sep="\n")


main()
