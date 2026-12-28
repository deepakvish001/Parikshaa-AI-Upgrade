import sys
import numpy as np


class WordReader:
    def __init__(self, layers, d, w):
        self.layers, self.w = layers, w
        self.store = [[np.zeros(d)] if kind == "S" else [np.zeros((0, d)), np.zeros((0, d))] for kind, _ in layers]

    def feed(self, x):
        for number, (kind, parts) in enumerate(self.layers):
            u = x / np.sqrt(np.mean(x * x) + 1e-6)
            held = self.store[[k for k, _ in self.layers].index(kind)]
            if kind == "S":
                a, b, c = parts
                held[0] = a * held[0] + b * u
                x = x + c * held[0]
            else:
                Q, K, V = parts
                held[0] = np.vstack([held[0], K @ u])[-self.w:]
                held[1] = np.vstack([held[1], V @ u])[-self.w:]
                scores = held[0] @ (Q @ u) / np.sqrt(len(u))
                weights = np.exp(scores - scores.max())
                x = x + (weights / weights.sum()) @ held[1]
        return x

    def size(self):
        return sum(part.size for held in self.store for part in held)


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        part = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return part

    out = []
    for _ in range(int(data[0])):
        n, d, w, pattern = int(data[at]), int(data[at + 1]), int(data[at + 2]), data[at + 3]
        at += 4
        layers = []
        for kind in pattern:
            if kind == "S":
                layers.append((kind, tuple(table(3, d))))
            else:
                layers.append((kind, (table(d, d), table(d, d), table(d, d))))
        reader = WordReader(layers, d, w)
        for x in table(n, d):
            out.append(" ".join("%.6f" % v for v in np.asarray(reader.feed(x.copy())).reshape(d).tolist()))
        out.append(str(int(reader.size())))
    print("\n".join(out))


main()
