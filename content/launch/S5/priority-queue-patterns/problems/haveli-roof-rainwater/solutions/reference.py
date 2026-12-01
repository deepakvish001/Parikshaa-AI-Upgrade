import heapq
import sys


def trapped_water(h):
    # Water leaves the roof only over the edge. Start from every edge tile and grow inwards, always from
    # the LOWEST wall level reached so far (a min-heap of (level, row, col)). When a new tile is lower than
    # that level, water stands on it up to the level; otherwise the tile itself becomes part of the wall.
    # Returns (total water, number of tiles that hold water).
    rows, cols = len(h), len(h[0])
    seen = [[False] * cols for _ in range(rows)]
    heap = []
    for i in range(rows):
        for j in range(cols):
            if i == 0 or j == 0 or i == rows - 1 or j == cols - 1:
                heap.append((h[i][j], i, j))
                seen[i][j] = True
    heapq.heapify(heap)
    water = 0
    wet = 0
    while heap:
        level, i, j = heapq.heappop(heap)
        for di, dj in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            x, y = i + di, j + dj
            if 0 <= x < rows and 0 <= y < cols and not seen[x][y]:
                seen[x][y] = True
                if h[x][y] < level:
                    water += level - h[x][y]
                    wet += 1  # viz: fill
                    heapq.heappush(heap, (level, x, y))
                else:
                    heapq.heappush(heap, (h[x][y], x, y))  # viz: wall
    return water, wet


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        rows, cols = int(data[pos]), int(data[pos + 1])
        pos += 2
        h = []
        for _ in range(rows):
            h.append([int(x) for x in data[pos:pos + cols]])
            pos += cols
        water, wet = trapped_water(h)
        out.append(f"{water} {wet}")
    sys.stdout.write("\n".join(out) + "\n")


main()
