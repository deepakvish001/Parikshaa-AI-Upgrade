import sys


def best_station(n, w, dish, links):
    # w[1..n] is the data, dish[s - 1] is "1" for a large dish. Return (s, strain).
    near = [[] for _ in range(n + 1)]
    for u, v in links:
        near[u].append(v)
        near[v].append(u)
    parent = [0] * (n + 1)
    order = [1]
    for x in order:
        for y in near[x]:
            if y != parent[x]:
                parent[y] = x
                order.append(y)
    total = sum(w)
    below = w[:]
    heavy = [0] * (n + 1)
    for x in reversed(order[1:]):
        p = parent[x]
        below[p] += below[x]  # viz: add
        heavy[p] = max(heavy[p], below[x])
    load = [max(heavy[s], total - below[s]) if s else 0 for s in range(n + 1)]
    middle = min(range(1, n + 1), key=lambda s: (load[s], s))
    far = [-1] * (n + 1)
    far[middle] = 0
    queue = [middle]
    for x in queue:
        for y in near[x]:
            if far[y] < 0:
                far[y] = far[x] + 1
                queue.append(y)
    best = min((s for s in range(1, n + 1) if dish[s - 1] == "1"), key=lambda s: (far[s], s))
    return best, load[best]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    w = [0] + [int(x) for x in data[1:n + 1]]
    dish = data[n + 1]
    links = [(int(data[n + 2 + 2 * i]), int(data[n + 3 + 2 * i])) for i in range(n - 1)]
    print(*best_station(n, w, dish, links))


main()
