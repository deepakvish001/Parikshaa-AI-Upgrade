import sys


def stop_camps(n, paths):
    # paths holds pairs (u, v). Return a list: the stopping camp for start 1, 2, ..., n.
    adj = [[] for _ in range(n + 1)]
    for u, v in paths:
        adj[u].append(v)
        adj[v].append(u)
    parent = [0] * (n + 1)
    order = [1]
    for x in order:
        for y in adj[x]:
            if y != parent[x]:
                parent[y] = x
                order.append(y)
    below = [1] * (n + 1)
    for x in reversed(order[1:]):
        below[parent[x]] += below[x]
    first = [0] * (n + 1)
    second = [0] * (n + 1)
    for x in range(1, n + 1):
        a = b = 0
        a_size = b_size = 0
        for y in adj[x]:
            s = below[y] if parent[y] == x else n - below[x]
            if s > a_size or (s == a_size and y < a):
                b, b_size = a, a_size
                a, a_size = y, s
            elif s > b_size or (s == b_size and y < b):
                b, b_size = y, s
        first[x], second[x] = a, b
    known = [0] * (2 * n + 2)
    for start in range(1, n + 1):
        state = 2 * start
        trail = []
        while not known[state]:
            x = state >> 1
            y = second[x] if state & 1 else first[x]  # viz: walk
            trail.append(state)
            if not y:
                known[state] = x
                break
            state = 2 * y + (first[y] == x)
        end = known[state]
        for s in trail:
            known[s] = end
    return [known[2 * x] for x in range(1, n + 1)]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    paths = list(zip(data[1::2], data[2::2]))
    print(*stop_camps(n, paths))


main()
