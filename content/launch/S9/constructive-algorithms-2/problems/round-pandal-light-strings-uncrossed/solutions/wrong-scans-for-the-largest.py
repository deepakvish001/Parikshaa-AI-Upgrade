import sys


def hang_strings(n, d):
    # d[i] is the count for pole i+1. Return a list of (u, v, t), or None.
    total = sum(d)
    if total % 2 or 2 * max(d) > total:
        return None
    half = total // 2
    size = 1
    while size < n:
        size *= 2
    tree = [0] * (2 * size)
    tree[size:size + n] = d
    for x in range(size - 1, 0, -1):
        tree[x] = max(tree[2 * x], tree[2 * x + 1])

    def put(i, value):
        x = size + i
        tree[x] = value
        x //= 2
        while x:
            tree[x] = max(tree[2 * x], tree[2 * x + 1])
            x //= 2

    need = list(d)
    ring = [i for i in range(n - 1, -1, -1) if d[i]]
    bundles = []
    cur = list(d)
    while ring and max(cur) < half:
        u = ring.pop()
        v = ring.pop()
        cur[u] = cur[v] = 0
        t = min(need[u], need[v], half - max(cur))
        bundles.append((u + 1, v + 1, t))
        half -= t
        for i in (v, u):
            need[i] -= t
            cur[i] = need[i]
            if need[i]:
                ring.append(i)
    for i in range(n):
        put(i, need[i])
    if ring:
        big = 1
        while big < size:
            big = 2 * big if tree[2 * big] == tree[1] else 2 * big + 1
        big -= size
        while ring:
            i = ring.pop()
            if i != big:
                bundles.append((big + 1, i + 1, need[i]))  # viz: star
    return bundles


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    d = [int(x) for x in data[1:]]
    bundles = hang_strings(n, d)
    if bundles is None:
        print("NO")
    else:
        print("YES")
        print(len(bundles))
        for u, v, t in bundles:
            print(u, v, t)


main()
