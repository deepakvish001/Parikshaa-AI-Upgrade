import sys


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n = next(data)
    adj = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        a, b = next(data), next(data)
        adj[a].append(b)
        adj[b].append(a)

    def walk(root):
        order, above, far = [root], [0] * (n + 1), [0] * (n + 1)
        for v in order:
            for u in adj[v]:
                if u != above[v]:
                    above[u], far[u] = v, far[v] + 1
                    order.append(u)
        return order, above, far

    known, kind, all_far = {}, [0] * (n + 1), [None]
    for root in range(1, n + 1):
        order, above, far = walk(root)
        text = {}
        for v in reversed(order):
            text[v] = known.setdefault(tuple(sorted(text[u] for u in adj[v] if u != above[v])), len(known))
        kind[root] = text[root]
        all_far.append(far)
    seen = {(kind[d], kind[p]) for d in range(1, n + 1) for p in range(1, n + 1) if d != p}
    print(len(seen))


main()
