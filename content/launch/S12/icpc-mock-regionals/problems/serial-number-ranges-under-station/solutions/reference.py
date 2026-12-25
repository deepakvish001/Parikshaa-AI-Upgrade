import sys


def answer_dispatcher(n, parent, serial, queries):
    # parent[v] for v >= 2, serial[v] for v >= 1, queries are (kind, u, v)
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for v in range(n, 1, -1):
        p = parent[v]
        size[p] += size[v]
        if heavy[p] == 0 or size[v] > size[heavy[p]]:
            heavy[p] = v
    head = [1] * (n + 1)
    tin = [1] * (n + 1)
    free = [2] * (n + 1)
    for v in range(2, n + 1):
        p = parent[v]
        head[v] = head[p] if heavy[p] == v else v
        tin[v] = free[p]
        free[p] += size[v]
        free[v] = tin[v] + 1
    tree = [0] * (n + 1)
    where = [0] * (n + 1)
    value = serial[:]
    for v in range(1, n + 1):
        where[value[v]] = v

    def mark(k, delta):
        a, b = where[k], where[k + 1]
        while head[a] != head[b]:
            if head[a] > head[b]:
                a = parent[head[a]]
            else:
                b = parent[head[b]]
        i = tin[min(a, b)]
        while i <= n:
            tree[i] += delta
            i += i & -i

    def total(i):
        s = 0
        while i > 0:
            s += tree[i]
            i &= i - 1
        return s

    for k in range(1, n):
        mark(k, 1)
    answer = []
    for kind, u, v in queries:
        if kind == 2:
            inside = total(tin[u] + size[u] - 1) - total(tin[u] - 1)
            answer.append(size[u] - inside)  # viz: ask
            continue
        a, b = value[u], value[v]
        touched = {k for k in (a - 1, a, b - 1, b) if 1 <= k < n}
        for k in touched:
            mark(k, -1)
        value[u], value[v] = b, a  # viz: swap
        where[a], where[b] = v, u
        for k in touched:
            mark(k, 1)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    serial = [0] + data[n + 1:2 * n + 1]
    body = data[2 * n + 1:2 * n + 1 + 3 * q]
    queries = list(zip(body[0::3], body[1::3], body[2::3]))
    print(*answer_dispatcher(n, parent, serial, queries))


main()
