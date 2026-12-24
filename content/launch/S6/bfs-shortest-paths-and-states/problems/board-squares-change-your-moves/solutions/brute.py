import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    rows = data[2:2 + r]
    moves = {"W": [(1, 0), (-1, 0), (0, 1), (0, -1)], "D": [(1, 1), (1, -1), (-1, 1), (-1, -1)]}
    moves["H"] = [(a, b) for a in (-2, -1, 1, 2) for b in (-2, -1, 1, 2) if abs(a) != abs(b)]
    best = {}
    for i in range(r):
        for j in range(c):
            if rows[i][j] == "S":
                best[(i, j, "W")] = 0
    changed = True
    while changed:
        changed = False
        for i in range(r):
            for j in range(c):
                for style in "WDH":
                    if (i, j, style) not in best:
                        continue
                    for di, dj in moves[style]:
                        x, y = i + di, j + dj
                        if 0 <= x < r and 0 <= y < c and rows[x][y] != "#":
                            now = rows[x][y] if rows[x][y] in "WDH" else style
                            if best[(i, j, style)] + 1 < best.get((x, y, now), 10**9):
                                best[(x, y, now)] = best[(i, j, style)] + 1
                                changed = True
    found = [d for (i, j, s), d in best.items() if rows[i][j] == "T"]
    print(min(found) if found else -1)


main()
