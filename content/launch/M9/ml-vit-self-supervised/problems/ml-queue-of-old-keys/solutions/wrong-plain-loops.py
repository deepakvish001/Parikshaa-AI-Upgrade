import sys
import math
import numpy as np


def train_with_ring(A, left, right, Q, m, lr, T):
    def times(row, table):
        return [sum(v * w for v, w in zip(row, col)) for col in zip(*table)]

    def unit(row):
        size = math.sqrt(sum(v * v for v in row))
        return ([v / size for v in row], size) if size >= 1e-12 else ([0.0] * len(row), 0.0)

    A = A.tolist()
    B = [r[:] for r in A]
    D, d = len(A), len(A[0])
    ring = [None] * Q
    slot = 0
    losses = []
    for views, others in zip(left.tolist(), right.tolist()):
        n = len(views)
        keys = [unit(times(v, B))[0] for v in others]
        known = [r for r in ring if r is not None]
        G = [[0.0] * d for _ in range(D)]
        total = 0.0
        for x, key in zip(views, keys):
            q, size = unit(times(x, A))
            power = [math.exp(sum(a * b for a, b in zip(q, r)) / T) for r in [key] + known]
            whole = sum(power)
            total -= math.log(power[0] / whole)
            if size == 0.0:
                continue
            mix = [power[0] * v for v in key]
            for w, r in zip(power[1:], known):
                for c in range(d):
                    mix[c] += w * r[c]
            e = [(v / whole - u) / T for v, u in zip(mix, key)]
            along = sum(a * b for a, b in zip(e, q))
            back = [(a - along * b) / size / n for a, b in zip(e, q)]
            for i in range(D):
                for c in range(d):
                    G[i][c] += x[i] * back[c]
        losses.append(total / n)
        A = [[a - lr * g for a, g in zip(r, s)] for r, s in zip(A, G)]
        B = [[m * b + (1 - m) * a for b, a in zip(r, s)] for r, s in zip(B, A)]
        for key in keys:
            ring[slot] = key
            slot = (slot + 1) % Q
    return losses, np.array([r if r is not None else [0.0] * d for r in ring]), slot


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, n, D, d, Q = (int(v) for v in data[at:at + 5])
        m, lr, T = (float(v) for v in data[at + 5:at + 8])
        at += 8
        A = np.array(data[at:at + D * d], dtype=np.float64).reshape(D, d)
        at += D * d
        size = S * 2 * n * D
        views = np.array(data[at:at + size], dtype=np.float64).reshape(S, 2, n, D)
        at += size
        losses, ring, slot = train_with_ring(A, views[:, 0], views[:, 1], Q, m, lr, T)
        print(" ".join("%.6f" % v for v in losses))
        print("%d" % slot)
        for row in np.asarray(ring).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
