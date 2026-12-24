import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    rows = data[2:2 + r]
    way = {"n": (-1, 0), "s": (1, 0), "w": (0, -1), "e": (0, 1)}
    back = {"n": "s", "s": "n", "w": "e", "e": "w"}

    def after(lid, d):
        if lid == "up":
            return d
        if lid == d:
            return None
        if lid == back[d]:
            return "up"
        return lid

    best = {}
    for i in range(r):
        for j in range(c):
            if rows[i][j] == "S":
                best[(i, j, "up")] = 0
    changed = True
    while changed:
        changed = False
        for i in range(r):
            for j in range(c):
                for lid in ("up", "n", "s", "w", "e"):
                    if (i, j, lid) not in best:
                        continue
                    for d, (di, dj) in way.items():
                        x, y, new = i + di, j + dj, after(lid, d)
                        if new and 0 <= x < r and 0 <= y < c and rows[x][y] != "#":
                            if best[(i, j, lid)] + 1 < best.get((x, y, new), 10**9):
                                best[(x, y, new)] = best[(i, j, lid)] + 1
                                changed = True
    found = [v for (i, j, lid), v in best.items() if lid == "up" and rows[i][j] == "T"]
    print(min(found) if found else -1)


main()
