import sys


def safe_walk(rows):
    # rows is a list of n strings of . K E R B. Return the fewest moves, or -1.
    n, m = len(rows), len(rows[0])
    cells = "".join(rows)
    ways = [(1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (1, -1), (-1, 1), (-1, -1)]
    danger = bytearray(n * m)
    for i, (dr, dc) in enumerate(ways):
        want = "R" if i < 4 else "B"
        lit = bytearray(n * m)
        down = range(n) if dr >= 0 else range(n - 1, -1, -1)
        across = range(m) if dc >= 0 else range(m - 1, -1, -1)
        for r in down:
            a = r - dr
            if not 0 <= a < n:
                continue
            for c in across:
                b = c - dc
                if 0 <= b < m:
                    prev = a * m + b
                    piece = cells[prev]
                    if (piece == want) if piece in "RB" else lit[prev]:
                        lit[r * m + c] = danger[r * m + c] = 1
    dist = [-1] * (n * m)
    start = cells.index("K")
    dist[start] = 0
    queue = [start]
    for v in queue:
        if cells[v] == "E":
            return dist[v]
        r, c = divmod(v, m)
        for dr, dc in ways:
            a, b = r + dr, c + dc
            if 0 <= a < n and 0 <= b < m:
                u = a * m + b
                if dist[u] < 0 and not danger[u] and cells[u] in ".E":
                    dist[u] = dist[v] + 1  # viz: move
                    queue.append(u)
    return -1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(safe_walk(data[2:2 + n]))


main()
