import sys
import numpy as np


class WordReader:
    # this program is broken: repair it
    def __init__(self, layers, d, w):
        self.layers, self.w = layers, w
        self.state = np.zeros(d)
        self.keys, self.values = np.zeros((0, d)), np.zeros((0, d))

    def feed(self, x):
        for kind, parts in self.layers:
            u = x / np.sqrt(np.mean(x * x) + 1e-6)
            if kind == "S":
                a, b, c = parts
                self.state = a * self.state + b * u
                x = x + c * self.state
            else:
                Q, K, V = parts
                self.keys = np.vstack([self.keys[-self.w:], K @ u])
                self.values = np.vstack([self.values[-self.w:], V @ u])
                scores = self.keys @ (Q @ u) / np.sqrt(len(u))
                weights = np.exp(scores - scores.max())
                x = x + (weights / weights.sum()) @ self.values
        return x

    def size(self):
        return self.state.size + self.keys.size + self.values.size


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
