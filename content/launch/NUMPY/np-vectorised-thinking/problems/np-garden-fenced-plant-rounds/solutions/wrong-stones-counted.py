import sys
import numpy as np


def grow(field, weeks):
    stone = field == 2
    live = (field == 1).astype(np.int64)
    for _ in range(weeks):
        padded = np.pad(live | stone, ((1, 1), (0, 0)))
        near = sum(np.roll(padded, (dr, dc), axis=(0, 1)) for dr in (-1, 0, 1) for dc in (-1, 0, 1))[1:-1] - live
        born = (live == 0) & (near == 3)
        stays = (live == 1) & (near >= 2) & (near <= 4)
        live = ((born | stays) & ~stone).astype(np.int64)
    return np.where(stone, 2, live)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, c, weeks = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        text = "".join(data[at:at + r])
        at += r
        field = np.array([".#X".index(ch) for ch in text]).reshape(r, c)
        out = grow(field, weeks)
        for row in out.tolist():
            print("".join(".#X"[v] for v in row))


main()
