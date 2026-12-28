import sys
import numpy as np


def number_patches(mask, near, least):
    H, W = mask.shape
    back = [(0, -1), (-1, 0)]
    if near == 8:
        back += [(-1, -1), (-1, 1)]
    parent = [0]

    def root(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    cells = mask.tolist()
    now = [[0] * W for _ in range(H)]
    for r in range(H):
        for c in range(W):
            if cells[r][c] == 0:
                continue
            seen = []
            for dr, dc in back:
                y, x = r + dr, c + dc
                if y >= 0 and 0 <= x < W and now[y][x] > 0:
                    seen.append(root(now[y][x]))
            if not seen:
                parent.append(len(parent))
                now[r][c] = len(parent) - 1
            else:
                low = min(seen)
                now[r][c] = low
                for s in seen:
                    parent[s] = low

    roots = np.array([root(x) for x in range(len(parent))])
    first = roots[np.array(now)]
    size = np.bincount(first.ravel(), minlength=len(parent))
    left = [x for x in range(1, len(parent)) if size[x] >= least]
    left.sort(key=lambda x: (size[x], x), reverse=True)
    final = np.zeros(len(parent), dtype=np.int64)
    for number, x in enumerate(left, 1):
        final[x] = number
    return final[first], [int(size[x]) for x in left]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W, near, least = [int(x) for x in data[at:at + 4]]
        at += 4
        mask = np.array([list(row) for row in data[at:at + H]], dtype=np.int64)
        at += H
        labels, sizes = number_patches(mask, near, least)
        print(*[len(sizes)] + [int(x) for x in sizes])
        for row in np.asarray(labels).tolist():
            print(*row)


main()
