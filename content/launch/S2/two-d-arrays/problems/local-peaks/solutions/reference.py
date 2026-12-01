import sys

# The 4 neighbours: up, down, left, right.
dr = [-1, 1, 0, 0]
dc = [0, 0, -1, 1]


def count_peaks(g):
    # A peak is strictly bigger than every neighbour it has. Missing neighbours are skipped.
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
                    continue
                if g[nr][nc] >= g[r][c]:
                    is_peak = False  # viz: beaten
                    break
            if is_peak:
                peaks += 1  # viz: peak
    return peaks


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    k = 2
    for r in range(n):
        g.append([int(x) for x in data[k:k + m]])
        k += m
    sys.stdout.write(str(count_peaks(g)) + "\n")


main()
