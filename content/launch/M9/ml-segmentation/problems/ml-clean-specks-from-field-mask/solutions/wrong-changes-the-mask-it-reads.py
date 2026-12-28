import sys
import numpy as np


def clean_mask(mask, element, anchor, steps, edge):
    H, W = mask.shape
    h, w = element.shape
    a, b = anchor
    now = mask.astype(bool)
    for letter in steps:
        wide = np.pad(mask.astype(bool), ((h, h), (w, w)), constant_values=bool(edge))
        now = np.full((H, W), letter == "E")
        for i, j in np.argwhere(element == 1):
            dr, dc = i - a, j - b
            if letter == "D":
                dr, dc = -dr, -dc
            part = wide[h + dr:h + dr + H, w + dc:w + dc + W]
            if letter == "E":
                now &= part
            else:
                now |= part
    return now.astype(np.int64)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W, h, w, a, b, edge = [int(x) for x in data[at:at + 7]]
        steps = data[at + 7]
        at += 8
        mask = np.array([list(row) for row in data[at:at + H]], dtype=np.int64)
        at += H
        element = np.array([list(row) for row in data[at:at + h]], dtype=np.int64)
        at += h
        result = clean_mask(mask, element, (a, b), steps, edge)
        for row in np.asarray(result).tolist():
            print("".join(map(str, row)))


main()
