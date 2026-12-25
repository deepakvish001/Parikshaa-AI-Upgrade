import sys


def count_winning_moves(n, d, p, a):
    # p[v] is the parent of stone v (v >= 2); a[1..n] are the diyas. Return the number of winning moves.
    kids = [[] for _ in range(n + 1)]
    depth = [0] * (n + 1)
    total = 0
    for v in range(2, n + 1):
        kids[p[v]].append(v)
        depth[v] = depth[p[v]] + 1
        if (depth[v] // d) % 2 == 1:
            total ^= a[v]
    if total == 0:
        return 0
    path = [0] * (n + 1)
    stack = [1]
    count = 0
    while stack:
        v = stack.pop()
        path[depth[v]] = v
        stack.extend(kids[v])
        if (depth[v] // d) % 2 == 1:  # viz: stone
            count += (a[v] ^ total) < a[v]
        elif depth[v] >= d:
            u = v
            for _ in range(d):
                u = p[u]
            need = (a[u] ^ total) - a[u]
            count += 0 < need <= a[v]
    return count


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, d = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    a = [0] + data[n + 1:]
    print(count_winning_moves(n, d, p, a))


main()
