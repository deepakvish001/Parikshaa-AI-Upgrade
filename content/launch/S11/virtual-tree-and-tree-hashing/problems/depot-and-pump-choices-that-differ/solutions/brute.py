import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n = next(data)
    adj = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        a, b = next(data), next(data)
        adj[a].append(b)
        adj[b].append(a)
    seen = set()
    for depot in range(1, n + 1):
        for pump in range(1, n + 1):
            if pump == depot:
                continue
            order, above = [depot], {depot: 0}
            for v in order:
                for u in adj[v]:
                    if u != above[v]:
                        above[u] = v
                        order.append(u)
            text = {}
            for v in reversed(order):
                inside = "".join(sorted(text[u] for u in adj[v] if u != above[v]))
                text[v] = ("[" if v == pump else "(") + inside + ")"
            seen.add(text[depot])
    print(len(seen))


main()
