import sys
import numpy as np


def floor_survivors(scores, temps, floors, needs):
    gap = np.sort(scores.max() - scores)
    depth = np.log(1.0 / floors)
    counts = np.empty(len(temps), dtype=np.int64)
    for r in range(len(temps)):
        weight = np.exp(-gap / temps[r])
        counts[r] = int((weight / weight.sum() >= floors[r]).sum())
    far = gap[needs - 1]
    safe = np.where(depth > 0, depth, 1.0)
    lowest = np.where(far == 0, 0.0, np.where(depth > 0, far / safe, -1.0))
    return counts, lowest


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        scores = np.array(data[at:at + n], dtype=np.float64)
        at += n
        rows = np.array(data[at:at + 3 * q], dtype=np.float64).reshape(q, 3)
        at += 3 * q
        counts, lowest = floor_survivors(scores, rows[:, 0].copy(), rows[:, 1].copy(), rows[:, 2].astype(np.int64))
        for r in range(q):
            out.append("%d %.6f" % (counts[r], lowest[r]))
    print("\n".join(out))


main()
