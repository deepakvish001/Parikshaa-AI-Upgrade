import sys

dr = [-1, 1, 0, 0]
dc = [0, 0, -1, 1]


# Wrong: a neighbour outside the grid is read as 0 instead of being skipped. So an edge cell
# with a value of 0 or below can never be a peak, even when it beats all its real neighbours.
def count_peaks(g):
    n = len(g)
    m = len(g[0])
    peaks = 0
    for r in range(n):
        for c in range(m):
            is_peak = True
            for k in range(4):
                nr = r + dr[k]
                nc = c + dc[k]
                if nr < 0 or nr >= n or nc < 0 or nc >= m:
                    value = 0
                else:
                    value = g[nr][nc]
                if value >= g[r][c]:
                    is_peak = False
            if is_peak:
                peaks += 1
    return peaks


data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(x) for x in data[2 + r * m: 2 + (r + 1) * m]] for r in range(n)]
print(count_peaks(g))
