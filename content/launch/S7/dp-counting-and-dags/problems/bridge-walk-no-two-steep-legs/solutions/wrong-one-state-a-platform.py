import sys


def shortest_walk(n, a, b, length, steep):
    # leg i goes a[i] to b[i]; no two steep legs in a row. Return (shortest length, routes mod 1000000007) or (-1, 0).
    mod = 1000000007
    far = 10**18
    out = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v, d, h in zip(a, b, length, steep):
        out[u].append((v, d, h))
        waiting[v] += 1
    dist = [[far] * (n + 1), [far] * (n + 1)]
    ways = [[0] * (n + 1), [0] * (n + 1)]
    dist[0][1], ways[0][1] = 0, 1
    queue = [u for u in range(1, n + 1) if waiting[u] == 0]
    for u in queue:
        for v, d, h in out[u]:
            for last in (0, 1):
                if ways[last][u] == 0 or (last and h):
                    continue
                total = dist[last][u] + d
                if last != (0 if dist[0][u] <= dist[1][u] else 1):
                    continue
                if total < dist[h][v]:
                    dist[h][v], ways[h][v] = total, ways[last][u]
                elif total == dist[h][v]:
                    ways[h][v] = (ways[h][v] + ways[last][u]) % mod
            waiting[v] -= 1  # viz: leg
            if waiting[v] == 0:
                queue.append(v)
    best = min(dist[0][n], dist[1][n])
    if best == far:
        return -1, 0
    return best, sum(ways[t][n] for t in (0, 1) if dist[t][n] == best) % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    end = 2 + 4 * m
    best, count = shortest_walk(n, data[2:end:4], data[3:end:4], data[4:end:4], data[5:end:4])
    if best < 0:
        print(-1)
    else:
        print(best, count)


main()
