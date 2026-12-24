import sys


def even_plan(n, roads):
    # roads is a list of (u, v, c). Return (spread, total), or None if impossible.
    if n == 1:
        return 0, 0
    ordered = sorted((c, u, v) for u, v, c in roads)
    best = None
    for start in range(min(1, len(ordered))):
        low = ordered[start][0]
        if start and ordered[start - 1][0] == low:
            continue
        parent = list(range(n + 1))  # viz: start
        left, total = n - 1, 0
        for k in range(start, len(ordered)):
            c, u, v = ordered[k]
            if best is not None and c - low > best[0]:
                break
            while parent[u] != u:
                parent[u] = u = parent[parent[u]]
            while parent[v] != v:
                parent[v] = v = parent[parent[v]]
            if u != v:
                parent[u] = v
                total += c
                left -= 1
                if not left:
                    if best is None or (c - low, total) < best:
                        best = (c - low, total)
                    break
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [tuple(data[i:i + 3]) for i in range(2, 2 + 3 * m, 3)]
    answer = even_plan(n, roads)
    if answer is None:
        print(-1)
    else:
        print(*answer)


main()
