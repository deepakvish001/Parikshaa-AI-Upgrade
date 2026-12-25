import sys


def seen_flags(n, parent, h):
    # parent[v] for v = 2..n, h[v] for v = 1..n. Return the n counts for villages 1..n.
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[parent[v]].append(v)
    value = [1] * (n + 1)
    path = [0] * (n + 1)
    place = [0] * (n + 1)
    hidden = [0] * (n + 1)
    before = [0] * (n + 1)
    length = 0
    order = []
    todo = [1]
    while todo:
        v = todo.pop()
        if v < 0:
            v = -v
            path[place[v]] = hidden[v]
            length = before[v]
            continue
        order.append(v)
        low, high = 0, length
        while low < high:
            mid = (low + high) // 2
            if h[path[mid]] >= h[v]:
                low = mid + 1
            else:
                high = mid
        if low:
            value[path[low - 1]] -= 1  # viz: block
        place[v], hidden[v], before[v] = low, path[low], length
        path[low] = v
        length = low + 1
        todo.append(-v)
        todo.extend(kids[v])
    for v in reversed(order[1:]):
        value[parent[v]] += value[v]  # viz: sum
    return value[1:]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:n]]
    h = [0] + [int(x) for x in data[n : 2 * n]]
    print(*seen_flags(n, parent, h))


main()
