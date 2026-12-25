import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s, k, T = data[:5]
    shops = data[5:5 + s]
    rest = data[5 + s:]
    lanes = [rest[4 * i:4 * i + 4] for i in range(m)]

    def far(x):
        dist = [10**18] * (n + 1)
        dist[1] = 0
        for _ in range(n):
            changed = False
            for u, v, length, cap in lanes:
                if cap < x:
                    continue
                if dist[u] + length < dist[v]:
                    dist[v] = dist[u] + length
                    changed = True
                if dist[v] + length < dist[u]:
                    dist[u] = dist[v] + length
                    changed = True
            if not changed:
                break
        return dist

    back = far(1)
    for x in sorted({lane[3] for lane in lanes}, reverse=True):
        out = far(x)
        costs = sorted(out[p] + back[p] for p in shops if out[p] < 10**18)
        if len(costs) >= k and sum(costs[:k]) <= T:
            print(x)
            return
    print(-1)


main()
