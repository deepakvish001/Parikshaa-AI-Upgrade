import sys
import numpy as np


def pick_paints(image, k):
    colours, many = np.unique(image.reshape(-1, 3), axis=0, return_counts=True)
    x, many = colours.astype(np.float64), many.astype(np.float64)
    m = len(x)
    if m <= k:
        return x[np.minimum(np.arange(k), m - 1)]

    def gaps(paints):
        return np.maximum((x * x).sum(1)[:, None] - 2 * x @ paints.T + (paints * paints).sum(1), 0)

    rng = np.random.default_rng(5)
    best_error, best = np.inf, None
    for _ in range(1):
        paints = x[rng.choice(m, p=many / many.sum())][None, :]
        while len(paints) < k:
            chance = many * gaps(paints).min(axis=1)
            paints = np.vstack([paints, x[rng.choice(m, p=chance / chance.sum())]])
        paints = image.reshape(-1, 3)[:k].astype(np.float64)
        for _ in range(60):
            owner = gaps(paints).argmin(axis=1)
            size = np.bincount(owner, weights=many, minlength=k)
            new = paints.copy()
            full = size > 0
            for a in range(3):
                new[full, a] = np.bincount(owner, weights=many * x[:, a], minlength=k)[full] / size[full]
            if np.array_equal(new, paints):
                break
            paints = new
        error = (many * gaps(paints).min(axis=1)).sum()
        if error < best_error:
            best_error, best = error, paints
    return np.clip(best, 0, 255)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        h, w, k = (int(v) for v in data[at:at + 3])
        at += 3
        image = data[at:at + 3 * h * w].reshape(h, w, 3).astype(np.uint8)
        at += 3 * h * w
        for c in pick_paints(image, k):
            print("%.4f %.4f %.4f" % tuple(c))


main()
