import sys
import heapq
def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    cost = [0] + data[1:n + 1]
    adj = [[] for _ in range(n + 1)]
    roads = []
    for i in range(2, n + 1):
        p = data[n + i - 1]
        adj[p].append(len(roads))
        adj[i].append(len(roads))
        roads.append((i, p))
    near = [False] * (n + 1)
    served = [False] * len(roads)
    left = len(roads)

    def around(v):
        return [v] + [roads[e][0] + roads[e][1] - v for e in adj[v]]

    def gain(v):
        found = set()
        for u in around(v):
            for e in adj[u]:
                if not served[e]:
                    found.add(e)
        return len(found)

    heap = [(-gain(v) / cost[v], v) for v in range(1, n + 1)] if n <= 2000 else []
    heapq.heapify(heap)
    total = 0
    if n > 2000:
        for v in range(1, n + 1):
            if left and gain(v):
                total += cost[v]
                for u in around(v):
                    for e in adj[u]:
                        if not served[e]:
                            served[e] = True
                            left -= 1
    while left:
        key, v = heapq.heappop(heap)
        now = -gain(v) / cost[v]
        if now > key:
            heapq.heappush(heap, (now, v))
            continue
        total += cost[v]
        for u in around(v):
            for e in adj[u]:
                if not served[e]:
                    served[e] = True
                    left -= 1
    print(total)
main()
