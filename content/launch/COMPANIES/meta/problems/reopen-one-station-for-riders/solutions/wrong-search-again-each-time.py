import sys


def largest(n, w, is_open, near):
    seen = [False] * (n + 1)
    best = 0
    for s in range(1, n + 1):
        if not is_open[s] or seen[s]:
            continue
        seen[s] = True
        todo = [s]
        total = 0
        while todo:
            a = todo.pop()
            total += w[a]
            for b in near[a]:
                if is_open[b] and not seen[b]:
                    seen[b] = True
                    todo.append(b)
        best = max(best, total)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    w = [0] + data[2:2 + n]
    is_open = [0] + data[2 + n:2 + 2 * n]
    near = [[] for _ in range(n + 1)]
    for i in range(2 + 2 * n, 2 + 2 * n + 2 * m, 2):
        u, v = data[i], data[i + 1]
        near[u].append(v)
        near[v].append(u)
    best, station = largest(n, w, is_open, near), 0
    for c in range(1, n + 1):
        if is_open[c]:
            continue
        is_open[c] = 1
        now = largest(n, w, is_open, near)
        if now > best:
            best, station = now, c
        is_open[c] = 0
    print(station, best)


main()
