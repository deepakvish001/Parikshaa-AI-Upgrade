import sys


def largest_load(n, k, T, shops, lanes):
    import heapq

    near = [[] for _ in range(n + 1)]
    for u, v, length, cap in lanes:
        near[u].append((v, length, cap))
        near[v].append((u, length, cap))

    def far(x):
        dist = [10**18] * (n + 1)
        dist[1] = 0
        todo = [(0, 1)]
        while todo:
            d, at = heapq.heappop(todo)
            if d > dist[at]:
                continue
            for to, length, cap in near[at]:
                if cap >= x and d + length < dist[to]:
                    dist[to] = d + length
                    heapq.heappush(todo, (d + length, to))
        return dist

    back = far(1)
    values = sorted({lane[3] for lane in lanes})
    low, high = 0, len(values)
    while low < high:
        mid = (low + high) // 2
        out = far(values[mid])
        costs = sorted(out[p] + back[p] for p in shops if out[p] < 10**18)
        walk = sum(costs[:k])
        if len(costs) >= k and walk <= T:  # viz: test
            low = mid + 1
        else:
            high = mid
    return values[low - 1] if low else -1


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, s, k, T = data[:5]
    shops = data[5:5 + s]
    at = 5 + s
    lanes = list(zip(data[at::4], data[at + 1::4], data[at + 2::4], data[at + 3::4]))
    print(largest_load(n, k, T, shops, lanes))


main()
