import sys


def smallest(adj, n):
    best = None
    for root in range(1, n + 1):
        for turn in range(max(1, len(adj[root]))):
            first = adj[root][turn:] + adj[root][:turn]
            below, above = {root: first}, {root: 0}
            order = [root]
            for v in order:
                for u in below[v]:
                    i = adj[u].index(v)
                    above[u] = v
                    below[u] = adj[u][i + 1 :] + adj[u][:i]
                    order.append(u)
            text = {}
            for v in reversed(order):
                text[v] = "(" + "".join(text.pop(u) for u in below[v]) + ")"
            if best is None or text[root] < best:
                best = text[root]
    return best


def main():
    data = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(data)):
        n = next(data)
        two = []
        for _ in range(2):
            adj = [[]] + [[next(data) for _ in range(next(data))] for _ in range(n)]
            two.append(smallest(adj, n))
        print("YES" if two[0] == two[1] else "NO")


main()
