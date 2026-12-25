import sys

import numpy as np


def share_boxes(van1, van2, k):
    line = np.concatenate((van1, van2))
    return [np.concatenate(p) for p in zip(np.array_split(van1, k), np.array_split(van2, k))]


def main():
    d = iter(sys.stdin.read().split())
    for _ in range(int(next(d))):
        a, b, k = int(next(d)), int(next(d)), int(next(d))
        next(d)
        v1 = np.array([int(next(d)) for _ in range(a)], dtype=np.int64)
        next(d)
        v2 = np.array([int(next(d)) for _ in range(b)], dtype=np.int64)
        c1, c2 = v1.copy(), v2.copy()
        parts = share_boxes(v1, v2, k)
        if not (np.array_equal(v1, c1) and np.array_equal(v2, c2)):
            print("a van was changed")
        elif len(parts) != k:
            print("need k parts")
        else:
            for p in parts:
                print(len(p), *p.tolist())


main()
