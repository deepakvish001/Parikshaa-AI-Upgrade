import sys


def main():
    lines = sys.stdin.read().split()
    r, c = int(lines[0]), int(lines[1])
    g = lines[2:]
    best = {}
    for i in range(r):
        for j in range(c):
            if g[i][j] == "S":
                best[(i, j)] = (0, 0)
    changed = True
    while changed:
        changed = False
        for i in range(r):
            for j in range(c):
                if g[i][j] == "#":
                    continue
                for a, b in ((i - 1, j), (i + 1, j), (i, j - 1), (i, j + 1)):
                    if (a, b) in best:
                        d, m = best[(a, b)]
                        new = (d + (g[i][j] == "D"), m + 1)
                        if (i, j) not in best or new < best[(i, j)]:
                            best[(i, j)] = new
                            changed = True
    for i in range(r):
        for j in range(c):
            if g[i][j] == "T":
                if (i, j) in best:
                    print(*best[(i, j)])
                else:
                    print(-1)


main()
