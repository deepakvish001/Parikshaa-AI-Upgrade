import sys


def cable_cost(n, k, a, x, y):
    # a[0] belongs to village 1. Return the smallest total cost, or -1.
    order = sorted(range(1, n + 1), key=lambda t: a[t - 1])
    blocked = [set() for _ in range(n + 1)]
    for t in range(k):
        blocked[x[t]].add(y[t])
        blocked[y[t]].add(x[t])
    parent = list(range(n + 1))

    def find(t):
        while parent[t] != t:
            parent[t] = parent[parent[t]]
            t = parent[t]
        return t

    total, left = 0, n - 1
    inf = 10**18
    while left:
        comp = [find(t) for t in order]
        jump = [n] * n
        for p in range(n - 2, -1, -1):
            jump[p] = p + 1 if comp[p + 1] != comp[p] else jump[p + 1]
        best = {}
        for p in range(n):
            t, g = order[p], comp[p]
            bad = blocked[t]
            j = 0
            while j < n:
                if comp[j] == g:
                    j = jump[j]
                elif order[j] in bad:
                    j += 1
                else:
                    cost = a[t - 1] + a[order[j] - 1]
                    if cost < best.get(g, (inf, 0))[0]:
                        best[g] = (cost, order[j])
                    break
        joined = False
        for g, (cost, other) in best.items():
            r, s = find(g), find(other)
            if r != s:
                parent[r] = s
                total += cost  # viz: join
                left -= 1
                joined = True
        if not joined:
            return total
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    t = 2 + n
    print(cable_cost(n, k, data[2:t], data[t::2], data[t + 1::2]))


main()
