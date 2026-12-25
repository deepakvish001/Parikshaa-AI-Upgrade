import sys
import heapq


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    start = "".join(data[2:2 + R])
    goal = "".join(data[2 + R:2 + 2 * R])
    cost = [int(x) for x in data[2 + 2 * R:]]
    dist = {start: 0}
    heap = [(0, start)]
    while heap:
        d, floor = heapq.heappop(heap)
        if floor == goal:
            print(d)
            return
        if d > dist[floor]:
            continue
        for r in range(R - 1):
            for c in range(C - 1):
                p = r * C + c
                q = p + C
                block = floor[p:p + 2] + floor[q:q + 2]
                if block == "LRLR":
                    new = floor[:p] + "UU" + floor[p + 2:q] + "DD" + floor[q + 2:]
                elif block == "UUDD":
                    new = floor[:p] + "LR" + floor[p + 2:q] + "LR" + floor[q + 2:]
                else:
                    continue
                total = d + cost[r * (C - 1) + c]
                if total < dist.get(new, 1 << 60):
                    dist[new] = total
                    heapq.heappush(heap, (total, new))


main()
