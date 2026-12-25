import sys


def waiting_cost(n, parent, u):
    # parent[i] for i = 2..n, u[i] for i = 1..n
    children = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        children[parent[i]].append(i)
    heap = [(-u[1], -1)]
    day = [0] * (n + 1)
    today = total = 0
    while heap:
        today += 1
        picked = []
        while heap and len(picked) < 2:
            station = -heapq.heappop(heap)[1]
            picked.append(station)
            day[station] = today  # viz: check
            total += u[station] * today
        for station in picked:
            for c in children[station]:
                heapq.heappush(heap, (-u[c], -c))
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    u = [0] + [int(x) for x in data[1:n + 1]]
    parent = [0, 0] + [int(x) for x in data[n + 1:]]
    print(waiting_cost(n, parent, u))


import heapq

main()
