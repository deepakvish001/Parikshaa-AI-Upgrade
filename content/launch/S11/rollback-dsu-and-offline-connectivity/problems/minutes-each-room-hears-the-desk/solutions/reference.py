import sys


def desk_minutes(n, T, tubes):
    # tubes[i] is (u, v, l, r). Return the totals of rooms 1..n.
    times = {0, T}
    for u, v, left, right in tubes:
        times.add(left)
        times.add(right)
    times = sorted(times)
    at = {t: i for i, t in enumerate(times)}
    leaves = len(times) - 1
    tree = [[] for _ in range(4 * leaves)]

    def place(node, low, high, first, last, tube):
        if first <= low and high <= last:
            tree[node].append(tube)
            return
        mid = (low + high) // 2
        if first <= mid:
            place(2 * node, low, mid, first, last, tube)
        if last > mid:
            place(2 * node + 1, mid + 1, high, first, last, tube)

    for u, v, left, right in tubes:
        place(1, 0, leaves - 1, at[left], at[right] - 1, (u, v))

    parent = list(range(n + 1))
    size = [1] * (n + 1)
    total = [0] * (n + 1)
    base = [0] * (n + 1)
    history = []

    def walk(node, low, high):
        mark = len(history)
        for u, v in tree[node]:
            while parent[u] != u:
                u = parent[u]
            while parent[v] != v:
                v = parent[v]
            if u != v:
                if size[u] < size[v]:
                    u, v = v, u
                parent[v] = u
                size[u] += size[v]
                base[v] = total[u]
                history.append(v)
        if low < high:
            mid = (low + high) // 2
            walk(2 * node, low, mid)
            walk(2 * node + 1, mid + 1, high)
        else:
            desk = 1
            while parent[desk] != desk:
                desk = parent[desk]
            total[desk] += times[low + 1] - times[low]  # viz: add
        while len(history) > mark:
            child = history.pop()
            root = parent[child]
            total[child] += total[root] - base[child]
            size[root] -= size[child]
            parent[child] = child

    walk(1, 0, leaves - 1)
    return total[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, T = data[:3]
    tubes = [tuple(data[3 + 4 * i:7 + 4 * i]) for i in range(m)]
    print(*desk_minutes(n, T, tubes))


main()
