import sys
from array import array


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    up = [0, 0] + data[1:n]
    crew = [0] + data[n:2 * n]
    cost = [0] + data[2 * n:3 * n]
    near = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        near[i].append(up[i])
        near[up[i]].append(i)
    below = {}
    for v in range(n, 0, -1):
        far = [-1] * (n + 1)
        far[v] = 0
        line = [v]
        for a in line:
            for b in near[a]:
                if far[b] < 0:
                    far[b] = far[a] + 1
                    line.append(b)
        # row[u]: the bill of v's part when v walks to u, the refuge u itself included
        row = below.pop(v, None) or array("q", [0]) * (n + 1)
        for u in range(1, n + 1):
            row[u] += cost[u] + crew[v] * far[u] ** 2
        best = min(row[1:])
        if v == 1:
            print(best)
            return
        p = up[v]
        if p not in below:
            below[p] = array("q", [0]) * (n + 1)
        total = below[p]
        for u in range(1, n + 1):
            total[u] += min(row[u] - cost[u], best)


main()
