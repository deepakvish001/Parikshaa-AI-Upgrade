import sys


def fewest_steps(rows):
    # rows is a list of n strings. Return the fewest steps, or -1.
    n, m = len(rows), len(rows[0])
    cells = "".join(rows)
    dist = [-1] * (2 * n * m)
    start = 2 * cells.index("S")
    dist[start] = 0
    queue = [start]
    for state in queue:
        v, swapped = divmod(state, 2)
        if cells[v] == "E":
            return dist[state]
        r, c = divmod(v, m)
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if not (0 <= a < n and 0 <= b < m):
                continue
            u = a * m + b
            ch = cells[u]
            if ch == "#" or (ch == "R" and swapped) or (ch == "B" and not swapped):
                continue
            nxt = 2 * u + (swapped ^ (ch == "*"))
            if dist[2 * u] < 0 and dist[2 * u + 1] < 0:
                dist[nxt] = dist[state] + 1  # viz: move
                queue.append(nxt)
    return -1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(fewest_steps(data[2:2 + n]))


main()
