import sys


def extra_rope(n, edges):
    # edges is a list of (a, b) ropes. Return a list: the answer for knots 1..n.
    near = [[] for _ in range(n + 1)]
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    parent = [0] * (n + 1)
    order = [1]
    for v in order:
        for w in near[v]:
            if w != parent[v]:
                parent[w] = v
                order.append(w)
    value = [0] * (n + 1)
    for v in reversed(order[1:]):
        value[parent[v]] ^= value[v] + 1  # viz: up
    want = [0] * (n + 1)
    for u in order[1:]:
        path = [u]
        while path[-1] != 1:
            path.append(parent[path[-1]])
        need = 0
        for i in range(len(path) - 2, -1, -1):
            if need >= 0:
                need = (need ^ value[path[i + 1]] ^ (value[path[i]] + 1)) - 1
        want[u] = need
    answer = []
    for v in range(1, n + 1):
        length = value[v] ^ want[v] if want[v] >= 0 else 0
        answer.append(length if length > 0 else -1)
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    edges = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n - 1)]
    print(*extra_rope(n, edges))


main()
