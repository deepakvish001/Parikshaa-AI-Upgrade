import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k = data[0]
    d = [data[1 + i * k:1 + (i + 1) * k] for i in range(k)]
    up = {}

    def find(a):
        up.setdefault(a, a)
        while up[a] != a:
            up[a] = up[up[a]]
            a = up[a]
        return a

    for x in range(1, k):
        for h in range(d[0][x] + 1):
            find((x, h))
        up[find((x, 0))] = find((1, 0))
    for x in range(1, k):
        for y in range(1, x):
            s = d[0][x] + d[0][y] - d[x][y]
            if s < 0 or s % 2 or s // 2 > min(d[0][x], d[0][y]):
                print("NO")
                return
            for h in range(s // 2 + 1):
                up[find((x, h))] = find((y, h))
    cables = set()
    for x in range(1, k):
        for h in range(d[0][x]):
            cables.add((find((x, h)), find((x, h + 1))))
    near = {}
    for a, b in cables:
        near.setdefault(a, []).append(b)
        near.setdefault(b, []).append(a)
    root = find((1, 0))
    coast = [root] + [find((x, d[0][x])) for x in range(1, k)]
    if len(near) != len(cables) + 1 or len(set(coast)) != k:
        print("NO")
        return
    for node in near:
        if (node in coast) != (len(near[node]) == 1):
            print("NO")
            return
    for i in range(k):
        dist = {coast[i]: 0}
        queue = [coast[i]]
        for a in queue:
            for b in near[a]:
                if b not in dist:
                    dist[b] = dist[a] + 1
                    queue.append(b)
        for j in range(k):
            if dist.get(coast[j]) != d[i][j]:
                print("NO")
                return
    name = {node: i + 1 for i, node in enumerate(coast)}
    for node in near:
        name.setdefault(node, len(name) + 1)
    print("YES")
    print(len(name))
    for a, b in cables:
        print(name[a], name[b])


main()
