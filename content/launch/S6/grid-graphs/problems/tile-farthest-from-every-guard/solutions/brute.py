import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rows = data[2:]
    cells = [(r, c) for r in range(n) for c in range(m) if rows[r][c] != "#"]
    best = {cell: 10**9 for cell in cells}
    for start in cells:
        if rows[start[0]][start[1]] != "G":
            continue
        dist = {start: 0}
        order = [start]
        for r, c in order:
            for other in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if other in best and other not in dist:
                    dist[other] = dist[(r, c)] + 1
                    order.append(other)
        for cell, d in dist.items():
            best[cell] = min(best[cell], d)
    worst = 0
    for r, c in cells:
        if rows[r][c] == ".":
            worst = max(worst, best[(r, c)])
    print(-1 if worst == 10**9 else worst)


main()
