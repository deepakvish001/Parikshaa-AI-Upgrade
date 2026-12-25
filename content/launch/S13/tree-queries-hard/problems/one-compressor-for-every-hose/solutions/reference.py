import sys


def pressure_needed(n, p, a, b):
    # p[i] is the cave from which cave i was dug, a[i] the need of its drill, b[i] the loss for each tunnel.
    # Return the answers for the caves 1..n.
    need = a[:]
    # A part of the mine: its caves (a cave comes after the one above it), the index of the cave above
    # each one, and the indices in order of the loss.
    order = sorted(range(n), key=lambda i: b[i + 1])
    parts = [(list(range(1, n + 1)), [0] + [p[i] - 1 for i in range(2, n + 1)], order)]
    while parts:
        cave, up, order = parts.pop()
        m = len(cave)
        if m == 2:
            u, v = cave
            need[u], need[v] = max(need[u], a[v] + b[v]), max(need[v], a[u] + b[u])  # viz: pair
            continue
        size = [1] * m
        c = m - 1
        while size[c] * 2 < m:
            size[up[c]] += size[c]
            c -= 1
        # Two groups of branches around cave c: the branch above c is in group 0.
        side, dist = [0] * m, [0] * m
        x, d = c, 0
        while x:
            x = up[x]
            d += 1
            dist[x] = d
        side[c] = 2
        load, deep = [m - size[c], 0], [d, 0]
        for i in range(m):
            if i == c or dist[i]:
                continue  # c and the caves above it are done
            x = up[i]
            if x == c:
                g = 0 if load[0] <= load[1] else 1
                load[g] += size[i]
                d = 1
            else:
                g = side[x]
                d = dist[x] + 1
            side[i], dist[i] = g, d
            if d > deep[g]:
                deep[g] = d
        # The upper border of the lines need = steep * x + low, for x tunnels on the other side of c.
        steep, low = ([], []), ([], [])
        for i in order:
            if i == c:
                continue
            ks, ms = steep[side[i]], low[side[i]]
            k = b[cave[i]]
            y = a[cave[i]] + k * dist[i]
            if ks and ks[-1] == k and ms[-1] >= y:
                continue
            while ks and ms[-1] <= y:
                ks.pop()
                ms.pop()
            while len(ks) > 1 and (ms[-2] - ms[-1]) * (k - ks[-1]) >= (ms[-1] - y) * (ks[-1] - ks[-2]):
                ks.pop()
                ms.pop()
            ks.append(k)
            ms.append(y)
        best = []
        for g in (0, 1):
            ks, ms = steep[g], low[g]
            t, last, row = 0, len(ks) - 1, [0]
            for x in range(1, deep[1 - g] + 1):
                y = ks[t] * x + ms[t]
                while t < last and ks[t + 1] * x + ms[t + 1] >= y:
                    t += 1
                    y = ks[t] * x + ms[t]
                row.append(y)
            best.append(row)
        best.reverse()  # best[g] is now for the caves of group g
        for i in range(m):
            if i != c:
                y = best[side[i]][dist[i]]
                if y > need[cave[i]]:
                    need[cave[i]] = y
        index = [0] * m
        fresh = []
        for g in (0, 1):
            keep = [i for i in range(m) if side[i] != 1 - g]
            for j, i in enumerate(keep):
                index[i] = j
            above = [index[up[i]] for i in keep]
            above[0] = 0
            fresh.append(([cave[i] for i in keep], above, [index[i] for i in order if side[i] != 1 - g]))
        parts += fresh  # viz: split
    return need[1:]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    p = [0, 0] + data[1:n]
    a = [0] + data[n:2 * n]
    b = [0] + data[2 * n:3 * n]
    print(*pressure_needed(n, p, a, b))


main()
