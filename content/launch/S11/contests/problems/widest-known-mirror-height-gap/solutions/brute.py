import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rows = [tuple(int(x) for x in data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    height = [None] * (n + 1)
    best = 0
    for start in range(1, n + 1):
        if height[start] is not None:
            continue
        height[start] = 0
        group = [start]
        inside = {start}
        changed = any(u == start or v == start for u, v, d in rows)
        while changed:
            changed = False
            for u, v, d in rows:
                if u in inside and v not in inside:
                    height[v] = height[u] + d
                    inside.add(v)
                    group.append(v)
                    changed = True
                elif v in inside and u not in inside:
                    height[u] = height[v] - d
                    inside.add(u)
                    group.append(u)
                    changed = True
        values = [height[x] for x in group]
        best = max(best, max(values) - min(values))
    print(best)


main()
