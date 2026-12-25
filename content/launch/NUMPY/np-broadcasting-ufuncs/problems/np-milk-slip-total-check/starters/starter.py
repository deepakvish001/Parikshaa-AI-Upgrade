import sys
import numpy as np


def wrong_slips(cans, written):
    # TODO: return a bool array, True where the slip is wrong
    return np.zeros(len(written), dtype=bool)


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    p = 1
    out = []
    for _ in range(t):
        f, k = int(data[p]), int(data[p + 1])
        p += 2
        cans = np.array(data[p:p + f * k], dtype=np.float64).reshape(f, k)
        p += f * k
        written = np.array(data[p:p + f], dtype=np.float64)
        p += f
        keep = (cans.copy(), written.copy())
        bad = wrong_slips(cans, written)
        if not (np.array_equal(cans, keep[0]) and np.array_equal(written, keep[1])):
            out.append("an input was changed")
        if bad.dtype != bool or bad.shape != (f,):
            out.append("the result must be a bool array of shape (f,)")
            continue
        found = np.flatnonzero(bad).tolist()
        out.append(" ".join(map(str, found)) if found else "-1")
    print("\n".join(out))


main()
