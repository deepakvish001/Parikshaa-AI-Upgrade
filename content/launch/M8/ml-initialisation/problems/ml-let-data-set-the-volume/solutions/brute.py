import sys


def layer_out(rows, W):
    width = len(W[0])
    return [[sum(h * W[i][j] for i, h in enumerate(row)) for j in range(width)] for row in rows]


def set_the_volume(X, weights, fresh):
    knobs = []
    rows, other = X, fresh
    for W in weights:
        z, zf = layer_out(rows, W), layer_out(other, W)
        s, b = [], []
        for j in range(len(W[0])):
            col = [row[j] for row in z]
            mean = sum(col) / len(col)
            spread = (sum((v - mean) ** 2 for v in col) / len(col)) ** 0.5
            scale = 1.0 if spread < 1e-6 else 1 / spread
            s.append(scale)
            b.append(0.0 - mean * scale)
        knobs.append((s, b))
        y = [[v * p + q for v, p, q in zip(row, s, b)] for row in z]
        last = [[v * p + q for v, p, q in zip(row, s, b)] for row in zf]
        rows = [[v if v > 0 else 0.0 for v in row] for row in y]
        other = [[v if v > 0 else 0.0 for v in row] for row in last]
    flat = [v for row in last for v in row]
    mean = sum(flat) / len(flat)
    return knobs, mean, (sum((v - mean) ** 2 for v in flat) / len(flat)) ** 0.5


def main():
    data = sys.stdin.read().split()
    at = 1

    def block(rows, cols):
        nonlocal at
        part = [[float(v) for v in data[at + i * cols:at + (i + 1) * cols]] for i in range(rows)]
        at += rows * cols
        return part

    for _ in range(int(data[0])):
        n, r, layers = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        sizes = [int(v) for v in data[at:at + layers + 1]]
        at += layers + 1
        X, fresh = block(n, sizes[0]), block(r, sizes[0])
        weights = [block(sizes[i], sizes[i + 1]) for i in range(layers)]
        knobs, mean, spread = set_the_volume(X, weights, fresh)
        for s, b in knobs:
            print(" ".join("%.8f" % v for v in s))
            print(" ".join("%.8f" % v for v in b))
        print("%.8f %.8f" % (mean, spread))


main()
