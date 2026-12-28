import sys
import numpy as np


def pick_crates(known, crate, new):
    keep = known.max(axis=0) > known.min(axis=0)
    a, b = known[:, keep], new[:, keep]
    both = np.concatenate([a, b])
    mean, spread = both.mean(axis=0), both.std(axis=0)
    a, b = (a - mean) / spread, (b - mean) / spread
    k = int(crate.max()) + 1
    centres = np.array([a[crate == c].mean(axis=0) for c in range(k)])
    far = np.sqrt(((b[:, None, :] - centres[None, :, :]) ** 2).sum(axis=2))
    best = np.argmax(far < far.min(axis=1, keepdims=True) + 1e-9, axis=1)
    return best, far[np.arange(len(new)), best]


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m, d, k = [int(x) for x in data[at:at + 4]]
        at += 4
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        best, far = pick_crates(table[:, :d], table[:, d].astype(np.int64), new)
        out += ["%d %.6f" % (c, x) for c, x in zip(best, far)]
    print("\n".join(out))


main()
