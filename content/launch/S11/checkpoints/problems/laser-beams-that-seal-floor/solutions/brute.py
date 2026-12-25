import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n = data[0]
    beams = [data[1 + 4 * i: 5 + 4 * i] for i in range(n)]
    xs = sorted({b[0] for b in beams} | {b[2] for b in beams})
    ys = sorted({b[1] for b in beams} | {b[3] for b in beams})
    px = {x: 2 * i + 1 for i, x in enumerate(xs)}
    py = {y: 2 * i + 1 for i, y in enumerate(ys)}
    w, h = 2 * len(xs) + 1, 2 * len(ys) + 1
    used = [[False] * h for _ in range(w)]
    for a, b, c, d in beams:
        for x in range(px[a], px[c] + 1):
            for y in range(py[b], py[d] + 1):
                used[x][y] = True
    regions = 0
    for i in range(w):
        for j in range(h):
            if used[i][j]:
                continue
            regions += 1
            used[i][j] = True
            todo = [(i, j)]
            while todo:
                x, y = todo.pop()
                for a, b in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= a < w and 0 <= b < h and not used[a][b]:
                        used[a][b] = True
                        todo.append((a, b))
    print(regions - 1)


main()
