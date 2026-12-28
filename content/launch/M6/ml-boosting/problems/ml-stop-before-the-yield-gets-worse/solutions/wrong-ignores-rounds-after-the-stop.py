import sys
import numpy as np


def read_runs(curves, patience, gain):
    K, R = curves.shape
    fine = np.isfinite(curves)
    level = np.full(K, np.inf)
    best = np.zeros(K, dtype=np.int64)
    stop = np.full(K, R)
    wait = np.zeros(K, dtype=np.int64)
    going = np.ones(K, dtype=bool)
    with np.errstate(invalid="ignore"):
        for r in range(R):
            error = curves[:, r]
            counts = going & fine[:, r] & (level - error > gain + 1e-9)
            level = np.where(counts, error, level)
            best[counts] = r + 1
            wait = np.where(counts, 0, wait + 1)
            done = going & (wait >= patience)
            stop[done] = r + 1
            going &= ~done
            if not going.any():
                break
        seen = fine & (np.arange(1, R + 1) <= stop[:, None])
        lowest = np.where(seen, curves, np.inf).min(axis=1)
        missed = np.where(best > 0, level - lowest, 0.0)
    return best, stop, stop - best, missed


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, r, patience, gain = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        curves = np.array(data[at:at + k * r], dtype=np.float64).reshape(k, r)
        at += k * r
        for row in zip(*read_runs(curves, patience, gain)):
            print("%d %d %d %.9f" % row)


main()
