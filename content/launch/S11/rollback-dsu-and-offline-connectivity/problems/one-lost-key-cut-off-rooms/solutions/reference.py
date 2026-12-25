import sys


def stranded_rooms(n, k, doors, stairs):
    # doors holds (u, v, c); stairs holds the rooms with a stairway. Return k numbers.
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    safe = [False] * (n + 1)
    for room in stairs:
        safe[room] = True
    good = len(stairs)
    history = []
    by_key = [[] for _ in range(k + 1)]

    def join(u, v):
        nonlocal good
        while parent[u] != u:
            u = parent[u]
        while parent[v] != v:
            v = parent[v]
        if u == v:
            return
        if size[u] < size[v]:
            u, v = v, u
        history.append((v, safe[u], good))
        if safe[u] != safe[v]:
            good += size[v] if safe[u] else size[u]  # viz: gain
            safe[u] = True
        parent[v] = u  # viz: join
        size[u] += size[v]

    def undo(mark):
        nonlocal good
        while len(history) > mark:
            child, was, before = history.pop()
            top = parent[child]
            size[top] -= size[child]
            safe[top] = was
            parent[child] = child
            good = before

    stranded = [0] * k

    def solve(low, high):
        if low == high:
            stranded[low - 1] = n - good  # viz: key
            return
        mid = (low + high) // 2
        for first, last, left, right in ((mid + 1, high, low, mid), (low, mid, mid + 1, high)):
            mark = len(history)
            for c in range(first, last + 1):
                for u, v in by_key[c]:
                    join(u, v)
            solve(left, right)
            undo(mark)

    for u, v, c in doors:
        by_key[c].append((u, v))
    for u, v in by_key[0]:
        join(u, v)
    solve(1, k)
    return stranded


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k, e = data[:4]
    stairs = data[4:4 + e]
    base = 4 + e
    doors = [tuple(data[base + 3 * i:base + 3 * i + 3]) for i in range(m)]
    print(*stranded_rooms(n, k, doors, stairs))


main()
