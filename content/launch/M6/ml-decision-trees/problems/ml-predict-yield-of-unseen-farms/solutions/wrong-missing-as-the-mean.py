import sys
import numpy as np


def best_question(X, y, least):
    """(feature, cut, missing go left) with the largest fall of the squared error, or None."""
    n, p = X.shape
    total, best, top = y.sum(), None, 1e-6
    for f in range(p):
        order = np.argsort(X[:, f], kind="stable")
        x, s = X[order, f], np.cumsum(y[order])
        known = n - int(np.isnan(x).sum())
        if known < 2:
            continue
        for side in (True, False):
            many = np.arange(1, known) + (n - known) * side
            left = s[:known - 1] + (total - s[known - 1]) * side
            allowed = (x[1:known] > x[:known - 1]) & (many >= least) & (n - many >= least)
            gain = left ** 2 / many + (total - left) ** 2 / np.maximum(n - many, 1) - total ** 2 / n
            gain = np.where(allowed, gain, -1.0)
            i = int(np.argmax(gain))
            if gain[i] > top + 1e-9:
                top, best = gain[i], (f, (x[i] + x[i + 1]) / 2, side)
    return best


def grow_and_predict(X, y, X_new, depth, least):
    out = np.full(len(X_new), y.mean())
    question = best_question(X, y, least) if depth > 0 else None
    if question is None:
        return out
    f, cut, side = question
    a = np.where(np.isnan(X[:, f]), side, X[:, f] <= cut)
    b = np.where(np.isnan(X_new[:, f]), side, X_new[:, f] <= cut)
    out[b] = grow_and_predict(X[a], y[a], X_new[b], depth - 1, least)
    out[~b] = grow_and_predict(X[~a], y[~a], X_new[~b], depth - 1, least)
    return out


def predict_yield(X, y, X_new):
    least = 1 if len(y) < 50 else 3
    middle = np.nanmean(X, axis=0)
    X, X_new = np.where(np.isnan(X), middle, X), np.where(np.isnan(X_new), middle, X_new)
    aside = np.arange(len(y)) % 3 == 2
    errors = []
    for depth in range(8):
        said = grow_and_predict(X[~aside], y[~aside], X[aside], depth, least)
        errors.append(np.mean((said - y[aside]) ** 2))
    return grow_and_predict(X, y, X_new, int(np.argmin(errors)), least)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        _, n, m, p = (int(v) for v in data[at:at + 4])
        at += 4
        old = np.array(data[at:at + n * (p + 1)], dtype=np.float64).reshape(n, p + 1)
        at += n * (p + 1)
        new = np.array(data[at:at + m * p], dtype=np.float64).reshape(m, p)
        at += m * p
        said = predict_yield(old[:, :p], old[:, p], new)
        print(" ".join("%.3f" % v for v in said))


main()
