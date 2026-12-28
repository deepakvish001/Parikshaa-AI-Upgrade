import sys
import math


def eliminate(A, rhs):
    d = len(rhs)
    M = [list(A[i]) + [rhs[i]] for i in range(d)]
    log_size = 0.0
    for c in range(d):
        best = max(range(c, d), key=lambda r: abs(M[r][c]))
        M[c], M[best] = M[best], M[c]
        log_size += math.log(abs(M[c][c]))
        for r in range(c + 1, d):
            f = M[r][c] / M[c][c]
            for k in range(c, d + 1):
                M[r][k] -= f * M[c][k]
    out = [0.0] * d
    for r in range(d - 1, -1, -1):
        left = M[r][d] - sum(M[r][k] * out[k] for k in range(r + 1, d))
        out[r] = left / M[r][r]
    return out, log_size


def one_point(x, layers):
    d = len(x)
    y = list(x)
    room = 0.0
    for layer in reversed(layers):
        if layer[0] == "affine":
            y, size = eliminate(layer[1], [y[j] - layer[2][j] for j in range(d)])
            room += size
        elif layer[0] == "leaky":
            for j in range(d):
                if y[j] < 0:
                    y[j] /= layer[1]
                    room += math.log(layer[1])
        else:
            h = [0.0] * d
            for j in range(d):
                h[layer[1][j]] = y[j]
            y = h
    return -0.5 * sum(v * v for v in y) - 0.5 * d * math.log(2 * math.pi) - room


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, d, L = int(next(data)), int(next(data)), int(next(data))
        layers = []
        for _ in range(L):
            kind = next(data)
            if kind == "affine":
                A = [[float(next(data)) for _ in range(d)] for _ in range(d)]
                layers.append((kind, A, [float(next(data)) for _ in range(d)]))
            elif kind == "leaky":
                layers.append((kind, float(next(data))))
            else:
                layers.append((kind, [int(next(data)) for _ in range(d)]))
        out = []
        for _ in range(n):
            out.append(one_point([float(next(data)) for _ in range(d)], layers))
        print(" ".join("%.6f" % v for v in out))


main()
