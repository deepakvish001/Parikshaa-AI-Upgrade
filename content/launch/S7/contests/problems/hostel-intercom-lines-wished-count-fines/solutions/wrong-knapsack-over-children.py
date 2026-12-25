import sys


def cheapest_lines(n, want, fine, corridors):
    # want[i] and fine[i] are for rooms 1..n (index 0 is unused); corridors is a list of (u, v, w).
    near = [[] for _ in range(n + 1)]
    for u, v, w in corridors:
        near[u].append((v, w))
        near[v].append((u, w))
    parent = [0] * (n + 1)
    cost_up = [0] * (n + 1)
    order = [1]
    for room in order:
        for other, w in near[room]:
            if other != parent[room]:
                parent[other] = room
                cost_up[other] = w
                order.append(other)
    base = [0] * (n + 1)
    changes = [[] for _ in range(n + 1)]
    result = [0, 0]
    for room in reversed(order):
        table = [base[room]]
        for change in changes[room]:
            table.append(table[-1] + change)
            for t in range(len(table) - 2, 0, -1):
                table[t] = min(table[t], table[t - 1] + change)
        for up in ((0, 1) if room > 1 else (0,)):
            result[up] = min(x + fine[room] * abs(t + up - want[room]) for t, x in enumerate(table))
        if room > 1:
            base[parent[room]] += result[0]
            changes[parent[room]].append(result[1] + cost_up[room] - result[0])
    return result[0]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    want = [0] + data[1:n + 1]
    fine = [0] + data[n + 1:2 * n + 1]
    rest = data[2 * n + 1:]
    corridors = [tuple(rest[i:i + 3]) for i in range(0, len(rest), 3)]
    print(cheapest_lines(n, want, fine, corridors))


main()
