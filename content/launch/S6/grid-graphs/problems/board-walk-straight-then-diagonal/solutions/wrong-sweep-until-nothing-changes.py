import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cells = "".join(data[2:])
    moves = (((1, 0), (-1, 0), (0, 1), (0, -1)), ((1, 1), (1, -1), (-1, 1), (-1, -1)))
    big = 10**9
    dist = [big] * (2 * n * m)
    dist[2 * cells.index("S")] = 0
    changed = True
    while changed:
        changed = False
        for state in range(2 * n * m):
            if dist[state] == big:
                continue
            v, parity = divmod(state, 2)
            r, c = divmod(v, m)
            for dr, dc in moves[parity]:
                a, b = r + dr, c + dc
                if 0 <= a < n and 0 <= b < m and cells[a * m + b] != "#":
                    nxt = 2 * (a * m + b) + 1 - parity
                    if dist[state] + 1 < dist[nxt]:
                        dist[nxt] = dist[state] + 1
                        changed = True
    e = cells.index("E")
    best = min(dist[2 * e], dist[2 * e + 1])
    print(-1 if best == big else best)


main()
