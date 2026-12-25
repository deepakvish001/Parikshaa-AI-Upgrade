import sys
import numpy as np


def grow(field, weeks):
    # return the field after the weeks
    pass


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
