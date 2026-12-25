import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        a, b = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        near[a].append((b, 0))
        near[b].append((a, 1))
    parent = [0] * (n + 1)
    way = [0] * (n + 1)
    order = [1]
    for u in order:
        for v, turned in near[u]:
            if v != parent[u]:
                parent[v] = u
                way[v] = turned
                order.append(v)
    into = [0] * (n + 1)
    out = [0] * (n + 1)
    flips = 0
    for v in reversed(order[1:]):
        u = parent[v]
        turned = way[v]
        for attempt in (turned, 1 - turned):
            i, o = into[u], out[u]
            if attempt == 1:
                i = max(i, into[v] + 1)
            else:
                o = max(o, out[v] + 1)
            if i + o <= k:
                break
        flips += attempt != turned
        into[u], out[u] = i, o
    print(flips)


main()
