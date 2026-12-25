import sys
from bisect import bisect_left


def toll_loops(n, k, roads):
    # roads is a list of (a, b, company). Return the number of loop drives with the discount.
    around = [[] for _ in range(n + 1)]
    for a, b, c in roads:
        around[a].append((b, c))
        around[b].append((a, c))
    order = sorted(range(1, n + 1), key=lambda j: len(around[j]))
    place = [0] * (n + 1)
    for i, j in enumerate(order):
        place[j] = i
    near = [sorted(place[b] * k + c - 1 for b, c in around[j]) for j in order]
    twice = 0
    for u in range(n):
        trips = []
        for road in near[u]:
            v, x = divmod(road, k)
            if v >= u:
                break
            row = near[v]
            trips += [r * k + x for r in row[:bisect_left(row, u * k)] if r % k != x]  # viz: middle
        if len(trips) < 2:
            continue
        exact = {}
        for t in trips:
            exact[t] = exact.get(t, 0) + 1
        by_end, by_start, by_last = {}, {}, {}
        for t, f in exact.items():
            twice += f * (f - 1)
            last, x = divmod(t, k)
            by_last[last] = by_last.get(last, 0) + f
            start = last // k * k + x
            by_start[start] = by_start.get(start, 0) + f
        for start, f in by_start.items():
            twice -= f * (f - 1)
            by_end[start // k] = by_end.get(start // k, 0) + f
        for f in by_last.values():
            twice -= f * (f - 1)
        for f in by_end.values():
            twice += f * (f - 1)
    return twice // 2


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, k = data[:3]
    print(toll_loops(n, k, list(zip(data[3::3], data[4::3], data[5::3]))))


main()
