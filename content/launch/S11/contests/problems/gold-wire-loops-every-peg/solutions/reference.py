import sys
from heapq import heappush, heappop


def cheapest_wire(R, C, board, across, down):
    # Return the smallest price, or -1.
    source, sink = R * C, R * C + 1
    graph = [[] for _ in range(R * C + 2)]

    def add(u, v, room, cost):
        graph[u].append([v, room, cost, len(graph[v])])
        graph[v].append([u, 0, -cost, len(graph[u]) - 1])

    dark = light = 0
    for r in range(R):
        for c in range(C):
            if board[r][c] == "#":
                continue
            cell = r * C + c
            if (r + c) % 2:
                light += 1
                add(cell, sink, 2, 0)
                continue
            dark += 1
            add(source, cell, 2, 0)
            for x, y in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
                if 0 <= x < R and 0 <= y < C and board[x][y] == ".":
                    price = down[min(r, x)][c] if y == c else across[r][min(c, y)]
                    add(cell, x * C + y, 1, price)
    if dark != light:
        return -1
    potential = [0] * len(graph)
    total = 0
    for _ in range(2 * dark):
        far = [None] * len(graph)
        back = [None] * len(graph)
        far[source] = 0
        queue = [(0, source)]
        while queue:
            d, u = heappop(queue)
            if d > far[u]:
                continue
            for edge in graph[u]:
                v, room, cost, _ = edge
                if room:
                    new = d + cost + potential[u] - potential[v]
                    if far[v] is None or new < far[v]:
                        far[v] = new
                        back[v] = edge
                        heappush(queue, (new, v))
        if far[sink] is None:
            return -1
        for v in range(len(graph)):
            if far[v] is not None:
                potential[v] += far[v]
        total += potential[sink]  # viz: push
        v = sink
        while v != source:
            edge = back[v]
            edge[1] -= 1
            twin = graph[v][edge[3]]
            twin[1] += 1
            v = twin[0]
    return total


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    board = data[2:2 + R]
    nums = iter(map(int, data[2 + R:]))
    across = [[next(nums) for _ in range(C - 1)] for _ in range(R)]
    down = [[next(nums) for _ in range(C)] for _ in range(R - 1)]
    print(cheapest_wire(R, C, board, across, down))


main()
