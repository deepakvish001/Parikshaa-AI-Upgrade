import sys

import numpy as np


def gate_totals(morning, evening):
    shown = np.minimum(morning.astype(np.int32) + evening, 32767).astype(np.int16)
    real = morning.astype(np.int32) + evening
    bad = int((shown != real).sum())
    return shown, real, bad


def main():
    d = iter(sys.stdin.read().split())
    for _ in range(int(next(d))):
        n = int(next(d))
        a = np.array([int(next(d)) for _ in range(n)], dtype=np.int16)
        b = np.array([int(next(d)) for _ in range(n)], dtype=np.int16)
        a0, b0 = a.copy(), b.copy()
        shown, real, bad = gate_totals(a, b)
        if not (np.array_equal(a, a0) and np.array_equal(b, b0)):
            print("an input was changed")
        elif shown.dtype != np.int16 or real.dtype != np.int32:
            print("wrong dtype")
        else:
            print(*shown.tolist())
            print(*real.tolist())
            print(int(bad))


main()
