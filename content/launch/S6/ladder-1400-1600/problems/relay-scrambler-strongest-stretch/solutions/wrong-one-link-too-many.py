import sys


def best_stretch(n, L, parent, mask):
    # parent[i], mask[i] are for towers 2..n. Return the answers for towers 2..n.
    children = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        children[parent[i]].append(i)
    value = [0] * (n + 1)
    for i in range(2, n + 1):
        value[i] = value[parent[i]] ^ mask[i]
    nodes = n * 21 + 2
    left = [0] * nodes
    right = [0] * nodes
    count = [0] * nodes
    used = [1]

    def change(x, delta):
        node = 0
        for bit in range(19, -1, -1):
            side = right if x >> bit & 1 else left
            if not side[node]:
                side[node] = used[0]
                used[0] += 1
            node = side[node]
            count[node] += delta

    def query(x):
        node, result = 0, 0
        for bit in range(19, -1, -1):
            if x >> bit & 1:
                want, other = left[node], right[node]
            else:
                want, other = right[node], left[node]
            if want and count[want]:
                node = want
                result |= 1 << bit
            else:
                node = other
        return result

    answer = [0] * (n + 1)
    path = []
    stack = [(1, False)]
    while stack:
        v, leaving = stack.pop()
        d = len(path) - 1 if leaving else len(path)
        old = d - L - 2
        if leaving:
            path.pop()
            if d:
                change(value[path[d - 1]], -1)
            if old >= 0:
                change(value[path[old]], 1)
            continue
        if d:
            change(value[path[d - 1]], 1)
        if old >= 0:
            change(value[path[old]], -1)
        if d:
            answer[v] = query(value[v])  # viz: ask
        path.append(v)
        stack.append((v, True))
        for c in reversed(children[v]):
            stack.append((c, False))
    return answer[2:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[0], data[1]
    parent = [0, 0] + data[2::2]
    mask = [0, 0] + data[3::2]
    print(*best_stretch(n, limit, parent, mask))


main()
