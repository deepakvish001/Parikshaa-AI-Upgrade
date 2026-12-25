import sys


def workshop_chance(n, t, parent):
    # t[i] is the type of junction i, parent[i] its parent (i = 2..n). Return n values mod 998244353.
    mod = 998244353
    degree = [0] * (n + 1)
    for v in range(2, n + 1):
        degree[v] += 1
        degree[parent[v]] += 1
    top_a = [0] * (n + 1)
    top_b = [0] * (n + 1)
    a = [0] * (n + 1)
    b = [0] * (n + 1)
    for v in range(n, 0, -1):
        if t[v]:
            a[v] = 1 if t[v] == 1 else 0
        else:
            inverse = pow(degree[v] - top_b[v], -1, mod)
            a[v] = top_a[v] * inverse % mod
            b[v] = inverse
        p = parent[v]
        top_a[p] += a[v]  # viz: fold
        top_b[p] += b[v]
    value = [0] * (n + 1)
    value[1] = a[1]
    kids = [0] * (n + 1)
    for v in range(2, n + 1):
        kids[parent[v]] += 1
    down = [0] * (n + 1)
    for v in range(n, 0, -1):
        if t[v]:
            down[v] = a[v]
        else:
            down[v] = down[v] * pow(kids[v] or 1, -1, mod) % mod
        down[parent[v]] += down[v]
    return down[1:]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    t = [0] + [int(x) for x in data[1:n + 1]]
    parent = [0, 0] + [int(x) for x in data[n + 1:]]
    print(*workshop_chance(n, t, parent))


main()
