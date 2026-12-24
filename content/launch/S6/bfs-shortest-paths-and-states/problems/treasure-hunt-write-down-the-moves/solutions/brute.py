import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    g = data[2:]
    best = {}
    for i in range(r):
        for j in range(c):
            if g[i][j] == "S":
                best[(i, j)] = ""
            if g[i][j] == "T":
                end = (i, j)
    changed = True
    while changed:
        changed = False
        for (i, j), path in list(best.items()):
            for ch, a, b in (("D", 1, 0), ("L", 0, -1), ("R", 0, 1), ("U", -1, 0)):
                x, y = i + a, j + b
                if 0 <= x < r and 0 <= y < c and g[x][y] != "#":
                    new = path + ch
                    old = best.get((x, y))
                    if old is None or (len(new), new) < (len(old), old):
                        best[(x, y)] = new
                        changed = True
    print(best.get(end, "-1"))


main()
