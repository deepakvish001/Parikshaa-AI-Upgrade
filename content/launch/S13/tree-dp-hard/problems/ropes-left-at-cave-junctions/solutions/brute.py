import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, ropes = data[0], data[1]
    worth = data[2:n + 2]
    near = [[] for _ in range(n)]
    for i, p in enumerate(data[n + 2:], 1):
        near[i].append(p - 1)
        near[p - 1].append(i)

    def ropes_needed(v, came, plan):
        needs = [ropes_needed(u, v, plan) for u in near[v] if u != came and plan >> u & 1]
        if not needs:
            return 0
        options = []
        for last in range(len(needs)):
            rest = needs[:last] + needs[last + 1:]
            options.append(max([needs[last]] + [1 + x for x in rest]))
        return min(options)

    def reached(v, came, plan):
        return 1 + sum(reached(u, v, plan) for u in near[v] if u != came and plan >> u & 1)

    best = [0] * n
    for plan in range(1, 1 << n):
        inside = [v for v in range(n) if plan >> v & 1]
        if reached(inside[0], -1, plan) != len(inside):
            continue
        total = sum(worth[v] for v in inside)
        for v in inside:
            if total > best[v] and ropes_needed(v, -1, plan) <= ropes:
                best[v] = total
    print(*best)


main()
