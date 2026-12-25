import sys
from heapq import heappush, heappop


def worst_closure(n, customers, kitchens, roads):
    # customers[0] belongs to junction 1; roads holds (u, v, w). Return (kitchen, stranded, extra).
    out = [[] for _ in range(n + 1)]
    for u, v, w in roads:
        out[u].append((v, w))
        out[v].append((u, w))
    first, second = [None] * (n + 1), [None] * (n + 1)
    heap = [(0, x, x) for x in sorted(kitchens)]
    while heap:
        time, v, source = heappop(heap)
        if first[v] is None:
            first[v] = (time, source)
        elif second[v] is None and first[v][1] != source:
            second[v] = (time, source)
        else:
            continue
        for u, w in out[v]:
            if second[u] is None:
                heappush(heap, (time + w, u, source))  # viz: push
    stranded, extra = [0] * (n + 1), [0] * (n + 1)
    for v in range(1, n + 1):
        if first[v] is None:
            continue
        time, source = first[v]
        if second[v] is None:
            stranded[source] += customers[v - 1]  # viz: loss
        else:
            extra[source] += customers[v - 1] * (second[v][0] - time)  # viz: loss2
    best = min(kitchens, key=lambda x: (-stranded[x], -extra[x], x))
    return best, stranded[best], extra[best]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    customers = data[3:3 + n]
    kitchens = data[3 + n:3 + n + k]
    rest = data[3 + n + k:]
    roads = list(zip(rest[0::3], rest[1::3], rest[2::3]))
    print(*worst_closure(n, customers, kitchens, roads))


main()
