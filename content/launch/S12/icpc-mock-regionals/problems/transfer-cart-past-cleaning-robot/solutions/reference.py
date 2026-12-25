import sys


def fastest_cart(n, bay, edges, patrol):
    # bay[i - 1] is 1 when station i has a parking bay
    L = len(patrol)
    near = [[] for _ in range(n + 1)]
    for u, v in edges:
        near[u].append(v)
        near[v].append(u)
    for u in range(1, n + 1):
        if bay[u - 1]:
            near[u].append(u)
    if patrol[0] == 1:
        return -1
    if n == 1:
        return 0
    seen = [False] * ((n + 1) * L)
    seen[L] = True
    queue = [(1, 0)]
    for u, t in queue:
        now = patrol[t % L]  # viz: pop
        then = patrol[(t + 1) % L]
        for v in near[u]:
            if v == then or (v != u and now == v and then == u):
                continue
            state = v * L + (t + 1) % L
            if not seen[state]:
                if v == n:
                    return t + 1  # viz: done
                seen[state] = True
                queue.append((v, t + 1))
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, L = data[:3]
    bay = data[3:3 + n]
    at = 3 + n
    edges = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(m)]
    patrol = data[at + 2 * m:]
    print(fastest_cart(n, bay, edges, patrol))


main()
