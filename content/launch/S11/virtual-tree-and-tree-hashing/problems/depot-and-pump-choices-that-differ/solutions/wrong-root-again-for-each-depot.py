import sys


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n = next(data)
    adj = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        a, b = next(data), next(data)
        adj[a].append(b)
        adj[b].append(a)
    known, depots, answer = {}, set(), 0
    for root in range(1, n + 1):
        order, above = [root], [0] * (n + 1)
        for v in order:
            for u in adj[v]:
                if u != above[v]:
                    above[u] = v
                    order.append(u)
        code, places = [0] * (n + 1), [0] * (n + 1)
        for v in reversed(order):
            kids = [u for u in adj[v] if u != above[v]]
            code[v] = known.setdefault(tuple(sorted(code[u] for u in kids)), len(known))
            places[v] = 1 + sum({code[u]: places[u] for u in kids}.values())
        if code[root] not in depots:
            depots.add(code[root])
            answer += places[root] - 1
    print(answer)


main()
