import sys


def main():
    data = sys.stdin.read().split()
    h, w = int(data[0]), int(data[1])
    grid = data[2:2 + h]
    sr, sc, tr, tc = [int(x) for x in data[2 + h:]]
    best = {(sr, sc): 0}
    changed = True
    while changed:
        changed = False
        for (r, c), d in list(best.items()):
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc, steps = r, c, 0
                while 0 <= nr + dr < h and 0 <= nc + dc < w and grid[nr + dr][nc + dc] == ".":
                    nr, nc, steps = nr + dr, nc + dc, steps + 1
                if (nr, nc) not in best or d + steps < best[(nr, nc)]:
                    best[(nr, nc)] = d + steps
                    changed = True
    print(best.get((tr, tc), -1))


main()
