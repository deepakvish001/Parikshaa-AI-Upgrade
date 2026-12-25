import sys


def main():
    data = sys.stdin.read().split()
    h, w = int(data[0]), int(data[1])
    grid = data[2:2 + h]
    sr, sc, tr, tc = [int(x) for x in data[2 + h:]]
    sys.setrecursionlimit(20000)
    best = [-1]
    used = {(sr, sc)}

    def walk(r, c, d):
        if (r, c) == (tr, tc):
            if best[0] == -1 or d < best[0]:
                best[0] = d
            return
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc, nd = r, c, d
            while 0 <= nr + dr < h and 0 <= nc + dc < w and grid[nr + dr][nc + dc] == ".":
                nr, nc, nd = nr + dr, nc + dc, nd + 1
            if (nr, nc) not in used:
                used.add((nr, nc))
                walk(nr, nc, nd)
                used.remove((nr, nc))

    walk(sr, sc, 0)
    print(best[0])


main()
