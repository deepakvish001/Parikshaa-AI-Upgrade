import sys


def shortest_sneak(rows, k):
    # rows is a list of n strings of . # S E. Return the fewest steps, or -1.
    n, m = len(rows), len(rows[0])
    cells = "".join(rows)
    wide = k + 1
    dist = [-1] * (n * m * wide)
    start = cells.index("S") * wide
    dist[start] = 0
    queue = [start]
    for state in queue:
        v, used = divmod(state, wide)
        if cells[v] == "E":
            return dist[state]
        r, c = divmod(v, m)
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if not (0 <= a < n and 0 <= b < m):
                continue
            u = a * m + b
            wall = cells[u] == "#"
            if wall and (cells[v] == "#" or used == k):
                continue
            nxt = u * wide + used + wall
            if all(dist[u * wide + i] < 0 for i in range(wide)):
                dist[nxt] = dist[state] + 1  # viz: move
                queue.append(nxt)
    return -1


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[2])
    print(shortest_sneak(data[3:3 + n], k))


main()
