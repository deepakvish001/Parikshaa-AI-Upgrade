import sys
import numpy as np


def clean_train(train, test, grid):
    rows = np.vstack((train, test))
    boxes = np.floor(rows / grid + 0.5).astype(np.int64)
    _, name = np.unique(boxes, axis=0, return_inverse=True)
    name = name.reshape(-1)
    old, new = name[:len(train)], name[len(train):]
    a, b = boxes[:len(train)], boxes[len(train):]
    kept = np.flatnonzero(~np.all([np.isin(a[:, j], b[:, j]) for j in range(a.shape[1])], axis=0))
    seen = int(np.isin(new, old).sum())
    return kept, seen


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m, d = data[at:at + 3].tolist()
        at += 3
        grid = data[at:at + d].copy()
        at += d
        rows = data[at:at + (n + m) * d].reshape(n + m, d)
        at += (n + m) * d
        kept, seen = clean_train(rows[:n].copy(), rows[n:].copy(), grid)
        kept = [int(x) for x in kept]
        out.append("%d %d" % (n - len(kept), seen))
        out.append(" ".join(map(str, kept)) if kept else "-1")
    print("\n".join(out))


main()
