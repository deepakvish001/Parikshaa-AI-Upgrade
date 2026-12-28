import sys
import numpy as np


def edit_photo(photo, steps):
    for step in steps:
        kind = step[0]
        if kind == "crop":
            top, left, h, w = step[1:]
            photo = photo[top:top + h, left:left + w]
        elif kind == "mirror":
            photo = photo[:, ::-1]
        elif kind == "turn":
            photo = np.rot90(photo, -step[1], axes=(0, 1))
        else:
            p, v = step[1:]
            H, W, C = photo.shape
            framed = np.full((H + 2 * p, W + 2 * p, C), v, dtype=photo.dtype)
            framed[p:p + H, p:p + W] = photo
            photo = framed
    return photo


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W, C, s = (int(x) for x in data[at:at + 4])
        at += 4
        photo = np.array(data[at:at + H * W * C], dtype=np.int64).astype(np.uint8).reshape(H, W, C)
        at += H * W * C
        steps = []
        for _ in range(s):
            size = {"crop": 4, "mirror": 0, "turn": 1, "pad": 2}[data[at]]
            steps.append((data[at],) + tuple(int(x) for x in data[at + 1:at + 1 + size]))
            at += 1 + size
        before = photo.copy()
        done = np.array(edit_photo(photo, steps))
        if not np.array_equal(before, photo):
            print("the input photo was changed")
            continue
        print(*done.shape)
        for row in done:
            print(" ".join(map(str, row.ravel().tolist())))


main()
