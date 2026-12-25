import sys


def winning_stalls(n, paths):
    # paths is a list of (u, v). Return (count, smallest) or (0, 0).
    near = [[] for _ in range(n + 1)]
    for u, v in paths:
        near[u].append(v)
        near[v].append(u)
    parent = [0] * (n + 1)
    order = [1]
    for v in order:
        for w in near[v]:
            if w != parent[v]:
                parent[w] = v
                order.append(w)
    good = [0] * (n + 1)
    for v in reversed(order[1:]):
        good[parent[v]] += good[v] == 0  # viz: up
    below = good[:]
    for v in order[1:]:
        p = parent[v]
        others = good[p] - (below[v] == 0)
        good[v] += others == 0  # viz: down
    wins = [s for s in range(1, n + 1) if len(near[s]) > 1 or n == 2]
    return len(wins), (wins[0] if wins else 0)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    paths = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n - 1)]
    print(*winning_stalls(n, paths))


main()
