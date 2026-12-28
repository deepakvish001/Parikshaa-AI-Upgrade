import sys


def carpet_times(heights, widths, tiles, X):
    M = []
    for i, h in enumerate(heights):
        for r in range(h):
            row = []
            for j, w in enumerate(widths):
                tile = tiles.get((i, j), 0.0)
                for c in range(w):
                    if isinstance(tile, list):
                        row.append(tile[r][c])
                    else:
                        row.append(tile if r == c else 0.0)
            M.append(row)
    k = len(X[0])
    return [[sum(a * X[c][q] for c, a in enumerate(row)) for q in range(k)] for row in M]


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(x) for x in data[at:at + cols]])
            at += cols
        return out

    for _ in range(int(data[0])):
        R, C, k, g = [int(x) for x in data[at:at + 4]]
        at += 4
        heights = [int(x) for x in data[at:at + R]]
        at += R
        widths = [int(x) for x in data[at:at + C]]
        at += C
        X = table(sum(widths), k)
        tiles = {}
        for _ in range(g):
            i, j, kind = int(data[at]), int(data[at + 1]), data[at + 2]
            at += 3
            if kind == "plain":
                tiles[(i, j)] = float(data[at])
                at += 1
            else:
                tiles[(i, j)] = table(heights[i], widths[j])
        for row in carpet_times(heights, widths, tiles, X):
            print(" ".join("%.4f" % (round(v, 4) + 0.0) for v in row))


main()
