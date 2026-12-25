import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    arcs = []
    for j in range(m):
        u, v, c, w = data[2 + 4 * j: 6 + 4 * j]
        arcs.append((u, v, c, w))
        arcs.append((v, u, c, w))
    big = 10**18
    time = [w if u == 1 else big for u, v, c, w in arcs]
    changed = True
    while changed:
        changed = False
        for i, (u, v, c, w) in enumerate(arcs):
            for j, (x, y, e, z) in enumerate(arcs):
                if x == v and e != c and time[i] + z < time[j]:
                    time[j] = time[i] + z
                    changed = True
    out = []
    for node in range(2, n + 1):
        best = min([time[i] for i, a in enumerate(arcs) if a[1] == node], default=big)
        out.append(best if best < big else -1)
    print(*out)


main()
