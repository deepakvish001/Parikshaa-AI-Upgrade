import sys


def main():
    data = sys.stdin.read().split()
    rows, cols, rope = int(data[0]), int(data[1]), int(data[2])
    p = [int(x) - 1 for x in data[3:11]]
    grid = data[11:]
    free = [(r, c) for r in range(rows) for c in range(cols) if grid[r][c] == "."]
    best = {((p[0], p[1]), (p[2], p[3])): 0}
    changed = True
    while changed:
        changed = False
        for (a, b), d in list(best.items()):
            for who in (0, 1):
                old = a if who == 0 else b
                for x in free:
                    if abs(x[0] - old[0]) + abs(x[1] - old[1]) != 1:
                        continue
                    u, v = (x, b) if who == 0 else (a, x)
                    if u == v or abs(u[0] - v[0]) + abs(u[1] - v[1]) > rope:
                        continue
                    if best.get((u, v), 10**9) > d + 1:
                        best[(u, v)] = d + 1
                        changed = True
    print(best.get(((p[4], p[5]), (p[6], p[7])), -1))


main()
