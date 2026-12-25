import sys


def farthest_spot(r, c, grid):
    # grid is a list of r strings. Return (row, column, steps), rows and columns from 1.
    wide = c + 2
    flat = "#" * wide + "".join("#" + row + "#" for row in grid) + "#" * wide
    dist = [-1] * len(flat)
    queue = [p for p, ch in enumerate(flat) if ch == "H"]
    for p in queue:
        dist[p] = 0
    for p in queue:
        for q in (p - 1, p + 1, p - wide, p + wide):
            if flat[q] != "#" and dist[q] < 0:
                dist[q] = dist[p] + 1
                queue.append(q)  # viz: reach
    worst, answer = -1, (0, 0, 0)
    for p, ch in enumerate(flat):
        if ch == ".":
            value = dist[p] if dist[p] >= 0 else len(flat)
            if value > worst:
                worst, answer = value, (p // wide, p % wide, dist[p])
    return answer


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    print(*farthest_spot(r, c, data[2:]))


main()
