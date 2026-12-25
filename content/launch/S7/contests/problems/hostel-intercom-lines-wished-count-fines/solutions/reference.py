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
        changes[room].sort()
        for up in ((0, 1) if room > 1 else (0,)):
            running = base[room]
            best = running + fine[room] * abs(up - want[room])
            for t, change in enumerate(changes[room], 1):
                running += change
                total = running + fine[room] * abs(t + up - want[room])
                if total < best:
                    best = total
            result[up] = best  # viz: room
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
