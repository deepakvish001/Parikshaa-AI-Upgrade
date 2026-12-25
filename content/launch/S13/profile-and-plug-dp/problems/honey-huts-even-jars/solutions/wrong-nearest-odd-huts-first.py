import sys


def road_cost(n, m, jars, right, down):
    # -1 in right or down: no road can be built there. Return the smallest price or -1.
    import heapq

    def ways(start):
        dist = {start: 0}
        heap = [(0, start)]
        while heap:
            c, (i, j) = heapq.heappop(heap)
            if c > dist[(i, j)]:
                continue
            for x, y, p in (
                (i, j + 1, right[i][j] if j + 1 < m else -1),
                (i, j - 1, right[i][j - 1] if j else -1),
                (i + 1, j, down[i][j] if i + 1 < n else -1),
                (i - 1, j, down[i - 1][j] if i else -1),
            ):
                if p >= 0 and c + p < dist.get((x, y), 10 ** 18):
                    dist[(x, y)] = c + p
                    heapq.heappush(heap, (c + p, (x, y)))
        return dist

    odd = [(i, j) for i in range(n) for j in range(m) if jars[i][j] % 2]
    pairs = []
    for k, u in enumerate(odd):
        dist = ways(u)
        pairs += [(dist[v], u, v) for v in odd[k + 1:] if v in dist]
    left, total = set(odd), 0
    for c, u, v in sorted(pairs):
        if u in left and v in left:
            left -= {u, v}
            total += c
    return -1 if left else total
    far = 10 ** 15
    size = 1 << m
    # bit j: a road crosses the border in column j; closed / opened: no road / a road comes from the left hut
    closed = [far] * size
    closed[0] = 0
    for i in range(n):
        opened = [far] * size
        for j in range(m):
            odd = jars[i][j] % 2  # viz: hut
            r = right[i][j] if j + 1 < m and right[i][j] >= 0 else far
            d = down[i][j] if i + 1 < n and down[i][j] >= 0 else far
            bit = 1 << j
            for base in range(0, size, 2 * bit):
                for a in range(base, base + bit):
                    b = a + bit
                    x, y = closed[a], opened[b]
                    same = x if x < y else y
                    x, y = closed[b], opened[a]
                    other = x if x < y else y
                    if odd:
                        same, other = other, same
                    closed[a] = same
                    opened[b] = same + r + d
                    opened[a] = other + r
                    closed[b] = other + d
    return closed[0] if closed[0] < far else -1


def main():
    rest = iter(map(int, sys.stdin.read().split()))
    n, m = next(rest), next(rest)
    jars = [[next(rest) for _ in range(m)] for _ in range(n)]
    right = [[next(rest) for _ in range(m - 1)] for _ in range(n)]
    down = [[next(rest) for _ in range(m)] for _ in range(n - 1)]
    print(road_cost(n, m, jars, right, down))


main()
