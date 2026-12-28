import sys


def run(rows, ys, A, B, v, rounds, spot):
    """Loss, and its slope for the one weight named by spot = (matrix, i, j)."""
    d, k = len(A), len(v)
    name, p, q = spot
    loss = slope = 0.0
    for x, y in zip(rows, ys):
        h, dh = [], []
        for j in range(k):
            z = sum(x[i] * A[i][j] for i in range(d))
            dz = x[p] if name == "A" and q == j else 0.0
            h.append(math.tanh(z))
            dh.append(dz / math.cosh(z) ** 2)
        for _ in range(rounds):
            nh, ndh = [], []
            for j in range(k):
                z = sum(h[i] * B[i][j] for i in range(k))
                dz = sum(dh[i] * B[i][j] for i in range(k))
                if name == "B" and q == j:
                    dz += h[p]
                nh.append(h[j] + math.tanh(z))
                ndh.append(dh[j] + dz / math.cosh(z) ** 2)
            h, dh = nh, ndh
        guess = sum(a * b for a, b in zip(h, v))
        change = sum(a * b for a, b in zip(dh, v))
        if name == "v":
            change += h[p]
        loss += (guess - y) ** 2 / len(ys)
        slope += 2 * (guess - y) * change / len(ys)
    return loss, slope


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, d, k, rounds, steps = (int(next(data)) for _ in range(5))
        lr = float(next(data))
        rows, ys = [], []
        for _ in range(n):
            rows.append([float(next(data)) for _ in range(d)])
            ys.append(float(next(data)))
        A = [[float(next(data)) for _ in range(k)] for _ in range(d)]
        B = [[float(next(data)) for _ in range(k)] for _ in range(k)]
        v = [float(next(data)) for _ in range(k)]
        losses = []
        for _ in range(steps):
            sa = [[run(rows, ys, A, B, v, rounds, ("A", i, j))[1] for j in range(k)] for i in range(d)]
            sb = [[run(rows, ys, A, B, v, rounds, ("B", i, j))[1] for j in range(k)] for i in range(k)]
            both = [run(rows, ys, A, B, v, rounds, ("v", i, 0)) for i in range(k)]
            losses.append(both[0][0])
            A = [[a - lr * s for a, s in zip(r, q)] for r, q in zip(A, sa)]
            B = [[a - lr * s for a, s in zip(r, q)] for r, q in zip(B, sb)]
            v = [a - lr * s[1] for a, s in zip(v, both)]
        losses.append(run(rows, ys, A, B, v, rounds, ("v", 0, 0))[0])
        for out in (losses, sum(A, []), sum(B, []), v):
            print(" ".join("%.8f" % z for z in out))


import math
main()
