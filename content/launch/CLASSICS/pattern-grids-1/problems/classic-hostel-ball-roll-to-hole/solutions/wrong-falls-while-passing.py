import sys
import heapq


def fewest_roll(h, w, grid, sr, sc, tr, tc):
    # grid is a list of h strings of length w. Return the fewest cells rolled, or -1.
    dist = [[-1] * w for _ in range(h)]
    dist[sr][sc] = 0
    heap = [(0, sr, sc)]
    while heap:
        d, r, c = heapq.heappop(heap)
        if d > dist[r][c]:
            continue
        if r == tr and c == tc:
            return d
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            nr, nc, nd = r, c, d
            while 0 <= nr + dr < h and 0 <= nc + dc < w and grid[nr + dr][nc + dc] == ".":
                nr += dr
                nc += dc
                nd += 1
                if nr == tr and nc == tc:
                    break
            if dist[nr][nc] == -1 or nd < dist[nr][nc]:
                dist[nr][nc] = nd  # viz: reach
                heapq.heappush(heap, (nd, nr, nc))
    return -1


def main():
    data = sys.stdin.read().split()
    h, w = int(data[0]), int(data[1])
    grid = data[2:2 + h]
    sr, sc, tr, tc = [int(x) for x in data[2 + h:]]
    print(fewest_roll(h, w, grid, sr, sc, tr, tc))


main()
