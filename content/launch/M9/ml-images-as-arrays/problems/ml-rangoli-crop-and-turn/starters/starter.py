import sys
import numpy as np


def edit_photo(photo, steps):
    pass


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
