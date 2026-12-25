import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    a, b, e, k = data[:4]
    ends = [(u - 1, a + v - 1) for u, v in zip(data[4::2], data[5::2])]
    load = [0] * (a + b)
    for u, v in ends:
        load[u] += 1
        load[v] += 1
    top = max(load)
    at = [[-1] * top for _ in range(a + b)]
    hour = [0] * e
    for i, (u, v) in enumerate(ends):
        p, q = at[u].index(-1), at[v].index(-1)
        path, node, c, d = [], v, p, q
        while p != q and at[node][c] >= 0:
            t = at[node][c]
            path.append(t)
            node = ends[t][0] + ends[t][1] - node
            c, d = d, c
        for t in path:
            for x in ends[t]:
                at[x][hour[t]] = -1
        for t in path:
            hour[t] = p + q - hour[t]
            for x in ends[t]:
                at[x][hour[t]] = t
        hour[i] = p
        at[u][p] = at[v][p] = i
    groups = [[] for _ in range(top)]
    for i in range(e):
        groups[hour[i]].append(i)
    hours = 0
    for g in groups:
        for j in range(0, len(g), k):
            hours += 1
            for t in g[j:j + k]:
                hour[t] = hours
    print(hours)
    print(*hour)


main()
