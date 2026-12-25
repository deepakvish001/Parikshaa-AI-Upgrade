import sys


def best_cords(n, u, v, w):
    # cord i joins u[i] and v[i] and earns w[i]. Return the largest total earning.
    parent = list(range(n + 1))
    colour = [0] * (n + 1)
    size = [1] * (n + 1)
    ring = [False] * (n + 1)

    def find(x):
        side = 0
        while parent[x] != x:
            side ^= colour[x]
            x = parent[x]
        return x, side

    near = [[] for _ in range(n + 1)]

    def walk(s):
        col = {s: 0}
        todo = [s]
        while todo:
            x = todo.pop()
            for y in near[x]:
                if y not in col:
                    col[y] = 1 - col[x]
                    todo.append(y)
        return col

    total = 0
    for i in sorted(range(len(u)), key=lambda j: -w[j]):
        col = walk(u[i])
        a, pa = find(u[i])
        b, pb = find(v[i])
        if v[i] in col:
            pa, pb = col[u[i]], col[v[i]]
        if a == b:
            if ring[a] or pa != pb:
                continue  # viz: skip
            ring[a] = True
        else:
            if ring[a] and ring[b]:
                continue
            if size[a] < size[b]:
                a, b = b, a
            parent[b] = a
            colour[b] = pa ^ pb ^ 1
            size[a] += size[b]
            ring[a] = ring[a] or ring[b]
        near[u[i]].append(v[i])
        near[v[i]].append(u[i])
        total += w[i]  # viz: take
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    u = [int(x) for x in data[2::3]]
    v = [int(x) for x in data[3::3]]
    w = [int(x) for x in data[4::3]]
    print(best_cords(n, u, v, w))


main()
