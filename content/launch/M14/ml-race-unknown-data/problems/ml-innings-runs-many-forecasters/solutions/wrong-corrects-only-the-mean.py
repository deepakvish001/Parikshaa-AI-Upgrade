import sys
import numpy as np


def blend_runs(past, runs, new):
    def fit(X, y, Z):
        mean, size = X.mean(axis=0), X.std(axis=0) + 1e-9
        A = (X - mean) / size
        w = np.linalg.solve(A.T @ A + np.eye(A.shape[1]), A.T @ (y - y.mean()))
        return y.mean() + A @ w, y.mean() + ((Z - mean) / size) @ w

    return fit(past.mean(axis=1)[:, None], runs, new.mean(axis=1)[:, None])[1]
    use = list(range(past.shape[1]))
    while len(use) > 3:
        growth = []
        for j in use:
            others = [i for i in use if i != j]
            before, after = fit(past[:, others], past[:, j], new[:, others])
            free = len(past) - len(use)
            usual = np.sum((before - past[:, j]) ** 2) / free
            growth.append(np.mean((after - new[:, j]) ** 2) / usual)
        worst = int(np.argmax(growth))
        if growth[worst] < 4.0:
            break
        use.pop(worst)
    return fit(past[:, use], runs, new[:, use])[1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, m = (int(x) for x in data[at + 2:at + 5])
        at += 5
        block = np.array(data[at:at + n * (m + 1)], dtype=np.float64).reshape(n, m + 1)
        at += n * (m + 1)
        new = np.array(data[at:at + q * m], dtype=np.float64).reshape(q, m)
        at += q * m
        got = blend_runs(block[:, :m], block[:, m], new)
        print(" ".join("%.3f" % x for x in got))


main()
