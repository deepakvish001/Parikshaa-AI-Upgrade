import sys
import numpy as np


def keep_exact(X, weights, biases, b, m):
    top = 2 ** (b - 1) - 1
    L = len(weights)

    def quantise(W):
        big = np.abs(W).max()
        if big == 0:
            return W
        return big / top * np.rint(W / (big / top))

    def run(matrices):
        H = X
        for l in range(L):
            H = H @ matrices[l] + biases[l]
            if l < L - 1:
                H = np.maximum(H, 0)
        return H

    copies = [quantise(W) for W in weights]
    exact = run(weights)

    def error(changed):
        mixed = [copies[l] if l in changed else weights[l] for l in range(L)]
        return float(np.mean((run(mixed) - exact) ** 2))

    errors = [error({l}) for l in range(L)]
    left = list(range(L))
    kept = []
    for _ in range(m):
        most = max(errors[l] for l in left)
        pick = next(l for l in left if errors[l] > most - 1e-9)
        left.remove(pick)
        kept.append(pick + 1)
    return errors, sorted(kept), float(sum(errors[l] for l in left))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        L, n, b, m = (int(v) for v in data[at:at + 4])
        d = [int(v) for v in data[at + 4:at + 5 + L]]
        at += 5 + L
        X = np.array(data[at:at + n * d[0]], dtype=np.float64).reshape(n, d[0])
        at += n * d[0]
        weights, biases = [], []
        for l in range(L):
            size = d[l] * d[l + 1]
            weights.append(np.array(data[at:at + size], dtype=np.float64).reshape(d[l], d[l + 1]))
            at += size
            biases.append(np.array(data[at:at + d[l + 1]], dtype=np.float64))
            at += d[l + 1]
        errors, kept, mix = keep_exact(X, weights, biases, b, m)
        print(" ".join("%.9f" % e for e in errors))
        print(" ".join(str(int(l)) for l in kept) or "none")
        print("%.9f" % mix)


main()
