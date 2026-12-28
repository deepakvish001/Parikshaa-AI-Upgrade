import sys
import numpy as np


def name_plants(X, kind, K, blend, new):
    n, d = X.shape
    size = np.bincount(kind, minlength=K)
    centre = np.zeros((K, d))
    C = np.zeros((K, d, d))
    for k in range(K):
        rows = X[kind == k]
        centre[k] = rows.mean(axis=0)
        R = rows - centre[k]
        C[k] = R.T @ R
    shared = C.sum(axis=0) / (n - K)
    scores = np.empty((len(new), K))
    for k in range(K):
        S = (1 - blend) * C[k] / (size[k] - 1) + blend * shared
        with np.errstate(all="ignore"):
            logdet = np.log(np.linalg.det(S))
        D = new - centre[k]
        far = (D * np.linalg.solve(S, D.T).T).sum(axis=1)
        scores[:, k] = -0.5 * logdet - 0.5 * far + np.log(size[k] / n)
    top = scores.max(axis=1, keepdims=True)
    pick = np.argmax(scores >= top - 1e-7, axis=1)
    return pick, scores[np.arange(len(new)), pick]


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, K, m = (int(x) for x in data[at:at + 4])
        blend = float(data[at + 4])
        at += 5
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        kind = np.array(data[at:at + n], dtype=np.int64)
        at += n
        new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        pick, score = name_plants(X, kind, K, blend, new)
        for p, s in zip(pick, score):
            out.append("%d %.6f" % (p, s))
    print("\n".join(out))


main()
