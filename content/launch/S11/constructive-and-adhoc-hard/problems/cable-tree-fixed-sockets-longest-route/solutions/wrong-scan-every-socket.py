import sys


def cable_tree(d, D):
    # d[i] is the degree of lighthouse i+1. Return the cables as (u, v) pairs, or [] when impossible.
    n = len(d)
    if sum(d) != 2 * n - 2:
        return []
    if n == 2:
        return [(1, 2)] if D == 1 else []
    inner = sorted((i for i in range(1, n + 1) if d[i - 1] > 1), key=lambda i: -d[i - 1])
    if D < 2 or D > len(inner) + 1:
        return []
    places = sorted(range(1, D), key=lambda p: -min(p, D - p))
    path = [0] * D
    for p, v in zip(places, inner):
        path[p] = v
    cables = [(path[p], path[p + 1]) for p in range(1, D - 1)]
    free = [[] for _ in range(D)]
    for p in range(1, D):
        v = path[p]
        sockets = d[v - 1] - (p > 1) - (p < D - 1)
        free[min(p, D - p) - 1].extend([v] * sockets)
    sockets = [(r, v) for r, row in enumerate(free) for v in row]
    for v in inner[D - 1:]:
        best = -1
        for i in range(len(sockets)):
            if best < 0 or sockets[i][0] > sockets[best][0]:
                best = i
        if best < 0 or sockets[best][0] == 0:
            return []
        r, up = sockets.pop(best)
        cables.append((up, v))
        sockets.extend([(r - 1, v)] * (d[v - 1] - 1))
    open_ends = [v for r, v in sockets]
    leaves = [i for i in range(1, n + 1) if d[i - 1] == 1]
    for v, leaf in zip(open_ends, leaves):
        cables.append((v, leaf))  # viz: hang
    return cables


def main():
    data = list(map(int, sys.stdin.read().split()))
    cables = cable_tree(data[2:], data[1])
    if not cables:
        print("NO")
        return
    print("YES")
    for u, v in cables:
        print(u, v)


main()
