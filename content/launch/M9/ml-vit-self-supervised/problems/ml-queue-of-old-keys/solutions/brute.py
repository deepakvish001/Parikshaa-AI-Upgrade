import sys
import math


def times(row, table):
    return [sum(v * line[c] for v, line in zip(row, table)) for c in range(len(table[0]))]


def unit(row):
    size = math.sqrt(sum(v * v for v in row))
    if size < 1e-12:
        return [0.0] * len(row), 0.0
    return [v / size for v in row], size


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def solve(A, left, right, Q, m, lr, T):
    D, d = len(A), len(A[0])
    A = [r[:] for r in A]
    B = [r[:] for r in A]
    ring = [None] * Q
    slot = 0
    losses = []
    for views, others in zip(left, right):
        n = len(views)
        keys = [unit(times(v, B))[0] for v in others]
        G = [[0.0] * d for _ in range(D)]
        total = 0.0
        known = [r for r in ring if r is not None]
        for x, k in zip(views, keys):
            q, size = unit(times(x, A))
            everyone = [k] + known
            power = [math.exp(dot(q, r) / T) for r in everyone]
            whole = sum(power)
            total -= math.log(power[0] / whole)
            if size == 0.0:
                continue
            e = [(sum(w / whole * r[c] for w, r in zip(power, everyone)) - k[c]) / T for c in range(d)]
            along = dot(e, q)
            for i in range(D):
                for c in range(d):
                    G[i][c] += x[i] * (e[c] - along * q[c]) / size / n
        losses.append(total / n)
        for i in range(D):
            for c in range(d):
                A[i][c] -= lr * G[i][c]
                B[i][c] = m * B[i][c] + (1 - m) * A[i][c]
        for k in keys:
            ring[slot] = k
            slot = 0 if slot == Q - 1 else slot + 1
    return losses, [r if r is not None else [0.0] * d for r in ring], slot


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(v) for v in data[at:at + cols]])
            at += cols
        return out

    for _ in range(int(data[0])):
        S, n, D, d, Q = (int(v) for v in data[at:at + 5])
        m, lr, T = (float(v) for v in data[at + 5:at + 8])
        at += 8
        A = table(D, d)
        left, right = [], []
        for _ in range(S):
            left.append(table(n, D))
            right.append(table(n, D))
        losses, ring, slot = solve(A, left, right, Q, m, lr, T)
        print(" ".join("%.6f" % v for v in losses))
        print(slot)
        for r in ring:
            print(" ".join("%.6f" % v for v in r))


main()
