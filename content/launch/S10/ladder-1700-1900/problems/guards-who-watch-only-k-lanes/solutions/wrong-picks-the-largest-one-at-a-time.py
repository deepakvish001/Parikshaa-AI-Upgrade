import sys


def min_guard_cost(n, K, cost, parent):
    base = [0] * (n + 1)
    savings = [[] for _ in range(n + 1)]
    for v in range(n, 0, -1):
        rest = savings[v]
        found = []
        while rest and len(found) < K:
            x = max(rest)
            rest.remove(x)
            found.append(x)
        with_guard = base[v] + cost[v - 1]
        # held: v also watches the lane to its parent
        held = with_guard - sum(found[:K - 1])
        free = min(base[v], with_guard - sum(found[:K]))  # viz: node
        if v == 1:
            return free
        p = parent[v - 2]
        base[p] += held
        if held > free:
            savings[p].append(held - free)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K = data[0], data[1]
    print(min_guard_cost(n, K, data[2:2 + n], data[2 + n:]))


main()
