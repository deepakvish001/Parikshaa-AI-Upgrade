import sys


def main():
    d = sys.stdin.read().split()
    n, m = int(d[0]), int(d[1])
    kind = d[2]
    edges = [(int(d[3 + 2 * i]) - 1, int(d[4 + 2 * i]) - 1) for i in range(m)]
    wards, labs = kind.count("W"), kind.count("L")
    g = [[] for _ in range(n)]
    for i, (u, v) in enumerate(edges):
        g[u].append((v, i))
        g[v].append((u, i))
    best = 0
    for cut in range(m):
        start = edges[cut][0]
        seen = {start}
        stack = [start]
        while stack:
            x = stack.pop()
            for y, i in g[x]:
                if i != cut and y not in seen:
                    seen.add(y)
                    stack.append(y)
        w = sum(1 for x in seen if kind[x] == "W")
        l = sum(1 for x in seen if kind[x] == "L")
        best = max(best, w * (labs - l) + (wards - w) * l)
    print(best)


main()
