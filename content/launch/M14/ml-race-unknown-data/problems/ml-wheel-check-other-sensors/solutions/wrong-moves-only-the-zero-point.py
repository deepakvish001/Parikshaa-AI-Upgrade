import sys
import numpy as np


def flat_wheels(home, flat, box, away):
    def common(rows):
        low, middle, high = np.percentile(rows, [25, 50, 75], axis=0)
        step = (rows - middle) / 100.0
        return np.clip(step, -4.0, 4.0)
        return np.where(np.abs(step) > 2.5, 0.0, step)

    X = common(home)
    mids = np.stack([X[flat == c].mean(axis=0) for c in (0, 1)])
    gap = X - mids[flat]
    spread = gap.T @ gap / len(X) + 1e-3 * np.eye(X.shape[1])
    w = np.linalg.solve(spread, mids[1] - mids[0])
    out = np.zeros(len(away), dtype=int)
    for b in np.unique(box):
        mine = box == b
        out[mine] = (common(away[mine]) - mids.mean(axis=0)) @ w > 0
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, d, g = (int(x) for x in data[at + 2:at + 6])
        at += 6
        block = np.array(data[at:at + n * (d + 2)], dtype=np.float64).reshape(n, d + 2)
        at += n * (d + 2)
        rest = np.array(data[at:at + q * (d + 1)], dtype=np.float64).reshape(q, d + 1)
        at += q * (d + 1)
        got = flat_wheels(block[:, 1:-1], block[:, -1].astype(np.int64), rest[:, 0].astype(np.int64), rest[:, 1:])
        print(" ".join(str(int(x)) for x in got))


main()
