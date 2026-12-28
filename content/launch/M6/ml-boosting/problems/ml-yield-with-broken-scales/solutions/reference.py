import sys
import numpy as np


def predict_yield(X, y, X_new):
    n, p = X.shape
    bins, rounds, rate, depth = 32, 300, 0.1, 2
    least = max(5, n // 25)
    lines = [np.unique(np.quantile(X[:, j], np.linspace(0, 1, bins + 1)[1:-1])) for j in range(p)]
    shift = bins * np.arange(p)
    code = np.stack([np.searchsorted(lines[j], X[:, j]) for j in range(p)], axis=1) + shift
    asked = np.stack([np.searchsorted(lines[j], X_new[:, j]) for j in range(p)], axis=1) + shift
    now = np.full(n, np.median(y))
    out = np.full(len(X_new), np.median(y))
    for _ in range(rounds):
        miss = y - now
        pull = np.sign(miss)
        todo = [(np.arange(n), np.arange(len(X_new)), 0)]
        while todo:
            rows, new, level = todo.pop()
            size = len(rows)
            if level < depth and size >= 2 * least:
                at = code[rows].ravel()
                S = np.bincount(at, np.repeat(pull[rows], p), bins * p).reshape(p, bins).cumsum(axis=1)
                C = np.bincount(at, minlength=bins * p).reshape(p, bins).cumsum(axis=1)
                T = S[0, -1]
                fine = (C >= least) & (size - C >= least)
                gain = S**2 / np.maximum(C, 1) + (T - S) ** 2 / np.maximum(size - C, 1) - T * T / size
                gain = np.where(fine, gain, -1.0)
                k = int(np.argmax(gain))
                if gain.flat[k] > 1e-9:
                    left, new_left = code[rows, k // bins] <= k, asked[new, k // bins] <= k
                    todo.append((rows[left], new[new_left], level + 1))
                    todo.append((rows[~left], new[~new_left], level + 1))
                    continue
            step = rate * np.median(miss[rows])
            now[rows] += step
            out[new] += step
    return out


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m, p = (int(v) for v in data[at + 1:at + 4])
        at += 4
        table = data[at:at + n * (p + 1)].reshape(n, p + 1)
        at += n * (p + 1)
        X_new = data[at:at + m * p].reshape(m, p).copy()
        at += m * p
        guess = np.asarray(predict_yield(table[:, :p].copy(), table[:, p].copy(), X_new), dtype=np.float64)
        out += ["%.4f" % v for v in guess.reshape(-1)]
    print("\n".join(out))


main()
