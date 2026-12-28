import sys
import numpy as np


def carpet_times(heights, widths, tiles, X):
    top = np.concatenate(([0], np.cumsum(heights)))
    left = np.concatenate(([0], np.cumsum(widths)))
    Y = np.zeros((int(top[-1]), X.shape[1]))
    for (i, j), tile in tiles.items():
        piece = X[left[j]:left[j + 1]]
        if isinstance(tile, float):
            for r in range(heights[i]):
                for q in range(X.shape[1]):
                    Y[top[i] + r, q] += tile * piece[r, q]
        else:
            for r in range(heights[i]):
                for c in range(widths[j]):
                    for q in range(X.shape[1]):
                        Y[top[i] + r, q] += tile[r, c] * piece[c, q]
    return Y


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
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
        kept = list(heights), list(widths), X.copy(), {place: np.copy(tile) for place, tile in tiles.items()}
        Y = np.round(carpet_times(heights, widths, tiles, X), 4) + 0.0
        same = kept[0] == heights and kept[1] == widths and np.array_equal(kept[2], X) and kept[3].keys() == tiles.keys()
        if not (same and all(np.array_equal(kept[3][place], tiles[place]) for place in tiles)):
            print("the inputs were changed")
        for row in Y.tolist():
            print(" ".join("%.4f" % v for v in row))


main()
