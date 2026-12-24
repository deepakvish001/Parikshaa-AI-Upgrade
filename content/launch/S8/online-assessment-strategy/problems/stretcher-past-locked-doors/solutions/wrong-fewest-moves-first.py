import sys


def stretcher_route(grid):
    # Return (doors, moves), or (-1, -1) when T cannot be reached.
    r, c = len(grid), len(grid[0])
    cells = "".join(grid)
    big = 10**6
    best = [None] * (r * c)
    start = cells.index("S")
    best[start] = 0
    heap = [(0, start)]
    while heap:
        cost, at = heapq.heappop(heap)
        if cost > best[at]:
            continue
        if cells[at] == "T":  # viz: pop
            return divmod(cost, big)[::-1]
        row, col = divmod(at, c)
        for a, b in ((row - 1, col), (row + 1, col), (row, col - 1), (row, col + 1)):
            if 0 <= a < r and 0 <= b < c and cells[a * c + b] != "#":
                to = a * c + b
                new = cost + big + (1 if cells[to] == "D" else 0)
                if best[to] is None or new < best[to]:
                    best[to] = new
                    heapq.heappush(heap, (new, to))
    return -1, -1


def main():
    data = sys.stdin.read().split()
    doors, moves = stretcher_route(data[2:])
    if doors < 0:
        print(-1)
    else:
        print(doors, moves)


import heapq

main()
