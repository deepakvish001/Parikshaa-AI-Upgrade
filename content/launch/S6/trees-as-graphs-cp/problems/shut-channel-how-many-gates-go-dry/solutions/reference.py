import sys


def root_tree(n, root, u, v, w=None):
    g = [[] for _ in range(n + 1)]
    for a, b, c in zip(u, v, w or [1] * len(u)):
        g[a].append((b, c))
        g[b].append((a, c))
    par = [0] * (n + 1)
    up = [0] * (n + 1)
    order = [root]
    for x in order:
        for y, c in g[x]:
            if y != par[x]:
                par[y] = x
                up[y] = c
                order.append(y)
    return order, par, up

def dry_gates(n, u, v, shut):
    order, par, _ = root_tree(n, 1, u, v)
    size = [1] * (n + 1)
    for gate in reversed(order[1:]):
        size[par[gate]] += size[gate]  # viz: add
    answer = []
    for c in shut:
        a, b = u[c - 1], v[c - 1]
        answer.append(size[b] if par[b] == a else size[a])
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    end = 2 + 2 * (n - 1)
    print(*dry_gates(n, data[2:end:2], data[3:end:2], data[end:]))


main()
