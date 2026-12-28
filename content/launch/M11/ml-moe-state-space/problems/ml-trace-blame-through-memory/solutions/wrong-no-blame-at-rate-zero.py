import sys
import numpy as np


def trace_blame(x, g, s, a, b, c):
    z = s[:, None] * a
    keep = np.exp(z)
    small = np.abs(z) < 0.5
    safe = np.where(small, 1.0, z)
    phi = s[:, None] * np.where(z == 0, 1.0, np.expm1(z) / np.where(z == 0, 1.0, z))
    series, term = np.zeros(z.shape), np.ones(z.shape)
    for k in range(18):
        series += term / (k + 2)
        term = term * np.where(small, z, 0.0) / (k + 1)
    bend = np.where(small, series, (z * keep - np.expm1(z)) / safe ** 2)
    slope = (s * s)[:, None] * np.where(z == 0, 0.0, bend)

    T, N = z.shape
    push = b * phi * x[:, None]
    h = np.zeros((T + 1, N))
    for t in range(T):
        h[t + 1] = keep[t] * h[t] + push[t]
    before, after = h[:-1], h[1:]
    error = after @ c - g

    blame = error[:, None] * c
    for t in range(T - 2, -1, -1):
        blame[t] += keep[t + 1] * blame[t + 1]

    da = (blame * (s[:, None] * keep * before + slope * b * x[:, None])).sum(axis=0)
    db = (blame * phi * x[:, None]).sum(axis=0)
    dc = error @ after
    ds = (blame * keep * (a * before + b * x[:, None])).sum(axis=1)
    return 0.5 * error @ error, da, db, dc, ds


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, N = int(data[at]), int(data[at + 1])
        at += 2
        parts = []
        for size in (T, T, T, N, N, N):
            parts.append(np.array(data[at:at + size], dtype=np.float64))
            at += size
        loss, da, db, dc, ds = trace_blame(*parts)
        print("%.6f" % loss)
        for row, size in ((da, N), (db, N), (dc, N), (ds, T)):
            print(" ".join("%.6f" % v for v in np.asarray(row).reshape(size).tolist()))


main()
