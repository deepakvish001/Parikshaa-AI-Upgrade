import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    g = data[2:]
    move = [(-1, 0), (0, 1), (1, 0), (0, -1)]
    best = {}

    def offer(i, j, d, made):
        x, y = i + move[d][0], j + move[d][1]
        if 0 <= x < r and 0 <= y < c and g[x][y] != "#" and made < best.get((x, y, d), 10**9):
            best[(x, y, d)] = made
            return True
        return False

    for i in range(r):
        for j in range(c):
            if g[i][j] == "S":
                for d in range(4):
                    offer(i, j, d, 1)
    changed = True
    while changed:
        changed = False
        for i in range(r):
            for j in range(c):
                for d in range(4):
                    if (i, j, d) in best:
                        for e in (d, (d + 1) % 4):
                            if offer(i, j, e, best[(i, j, d)] + 1):
                                changed = True
    found = [v for (i, j, d), v in best.items() if g[i][j] == "D"]
    print(min(found, default=-1))


main()
