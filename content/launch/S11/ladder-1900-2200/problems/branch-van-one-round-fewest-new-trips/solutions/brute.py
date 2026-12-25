import sys


def main():
    from itertools import combinations_with_replacement
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    edges = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    options = [(a, b) for a in range(1, n + 1) for b in range(1, n + 1) if a != b]

    def good(all_edges):
        bal = [0] * (n + 1)
        adj = {}
        for a, b in all_edges:
            bal[a] += 1
            bal[b] -= 1
            adj.setdefault(a, []).append(b)
            adj.setdefault(b, []).append(a)
        if any(bal):
            return False
        if not adj:
            return True
        start = next(iter(adj))
        seen = {start}
        stack = [start]
        while stack:
            x = stack.pop()
            for y in adj[x]:
                if y not in seen:
                    seen.add(y)
                    stack.append(y)
        return len(seen) == len(adj)

    k = 0
    while True:
        for extra in combinations_with_replacement(options, k):
            if good(edges + list(extra)):
                print(k)
                for a, b in extra:
                    print(a, b)
                return
        k += 1


main()
