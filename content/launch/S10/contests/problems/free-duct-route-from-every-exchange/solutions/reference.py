import sys


def exchange_costs(n, k, roads):
    # roads is a list of (u, v, w). Return the costs for r = 1..n as a list.
    near = [[] for _ in range(n + 1)]
    for u, v, w in roads:
        near[u].append((v, w))
        near[v].append((u, w))
    parent = [0] * (n + 1)
    length = [0] * (n + 1)
    order = [1]
    for v in order:
        for u, w in near[v]:
            if u != parent[v]:
                parent[u] = v
                length[u] = w
                order.append(u)
    size = [1] * (n + 1)
    for v in reversed(order[1:]):
        size[parent[v]] += size[v]

    down_price = [0] * (n + 1)
    up_price = [0] * (n + 1)
    total = [0] * (n + 1)
    for v in order[1:]:
        down_price[v] = length[v] * ((size[v] + k - 1) // k)
        up_price[v] = length[v] * ((n - size[v] + k - 1) // k)
        total[1] += down_price[v]

    first = [0] * (n + 1)
    second = [0] * (n + 1)
    for v in reversed(order[1:]):
        p = parent[v]
        value = down_price[v] + first[v]  # viz: branch
        if value > first[p]:
            second[p] = first[p]
            first[p] = value
        elif value > second[p]:
            second[p] = value

    above = [0] * (n + 1)
    for v in order[1:]:
        p = parent[v]
        other = second[p] if down_price[v] + first[v] == first[p] else first[p]
        above[v] = up_price[v] + max(above[p], other)
        total[v] = total[p] - down_price[v] + up_price[v]
    return [total[v] - max(first[v], above[v]) for v in range(1, n + 1)]


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    roads = [(int(data[i]), int(data[i + 1]), int(data[i + 2])) for i in range(2, 3 * n - 1, 3)]
    print(*exchange_costs(n, k, roads))


main()
