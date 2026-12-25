import sys


def nearest_treasure(rows):
    # rows is a list of n strings of . # T @. Return (row, column, steps).
    n, m = len(rows), len(rows[0])
    cells = "".join(rows)
    dist = [-1] * (n * m)
    start = cells.index("@")
    dist[start] = 0
    queue = [start]
    for v in queue:
        r, c = divmod(v, m)
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            u = a * m + b
            if 0 <= a < n and 0 <= b < m and cells[u] != "#" and dist[u] < 0:
                dist[u] = dist[v] + 1  # viz: step
                queue.append(u)
    best = -1
    for v in range(n * m):
        if cells[v] == "T" and dist[v] >= 0 and (best < 0 or dist[v] < dist[best]):
            best = v
    if best < 0:
        return -1, -1, -1
    return best // m + 1, best % m + 1, dist[best]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(*nearest_treasure(data[2:2 + n]))


main()
