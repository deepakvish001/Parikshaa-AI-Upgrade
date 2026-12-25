import sys


def powered_houses(parent, strength, houses, vs, ws):
    # poles are 1..n. parent, strength and houses are lists with index 0 unused.
    n = len(houses) - 1
    size = [1] * (n + 1)
    for i in range(n, 1, -1):
        size[parent[i]] += size[i]
    tin = [1] * (n + 1)
    free = [2] * (n + 1)
    for i in range(2, n + 1):
        tin[i] = free[parent[i]]
        free[parent[i]] += size[i]
        free[i] = tin[i] + 1
    tree = [0] * (n + 2)

    def add(i, x):
        while i <= n:
            tree[i] += x
            i += i & -i

    def total(i):
        s = 0
        while i > 0:
            s += tree[i]
            i -= i & -i
        return s

    def reach(v):
        return houses[v] + total(tin[v] + size[v] - 1) - total(tin[v] - 1)

    top = list(range(n + 1))

    def find(x):
        while top[x] != x:
            top[x] = top[top[x]]
            x = top[x]
        return x

    lines = sorted(range(2, n + 1), key=strength.__getitem__, reverse=True)
    used = 0
    answer = [0] * len(vs)
    for j in sorted(range(len(vs)), key=ws.__getitem__, reverse=True):
        while used < n - 1 and strength[lines[used]] >= ws[j]:
            c = lines[used]
            p = parent[c]
            x = reach(c)
            t = find(p)
            add(tin[p], x)  # viz: join
            if t > 1:
                add(tin[parent[t]], -x)
            top[c] = t
            used += 1
        answer[j] = reach(vs[j])  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    strength = [0, 0] + data[n + 1:2 * n]
    houses = [0] + data[2 * n:3 * n]
    rest = data[3 * n:]
    for x in powered_houses(parent, strength, houses, rest[0:2 * q:2], rest[1:2 * q:2]):
        print(x)


main()
