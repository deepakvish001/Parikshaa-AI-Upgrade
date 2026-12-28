import sys
import numpy as np


def unpack(flat, d, a, b):
    """The flat row as (A1, g1, s1, A2, g2, s2, v, c)."""
    ends = np.cumsum([d * a, a, a, a * b, b, b, b])
    A1, g1, s1, A2, g2, s2, v, c = np.split(flat, ends)
    return A1.reshape(d, a), g1, s1, A2.reshape(a, b), g2, s2, v, c[0]


def forward(parts, rows, known=None):
    """The guesses, and the statistics used: the known ones, or fresh ones of these rows."""
    A1, g1, s1, A2, g2, s2, v, c = parts
    used, h = [], rows
    for i, (A, g, s) in enumerate(((A1, g1, s1), (A2, g2, s2))):
        z = h @ A
        mean, var = (z.mean(axis=0), z.var(axis=0)) if known is None else known[i]
        used.append((mean, var))
        h = np.maximum(0.0, g * (z - mean) / np.sqrt(var + 0.00001) + s)
    return h @ v + c, used


def average_late_runs(run, skip, cycle, d, a, b, train, test):
    stops = run[skip + cycle - 1::cycle]
    if len(stops) == 0:
        stops = run[-1:]
    parts = unpack(stops.mean(axis=0), d, a, b)
    each = [forward(unpack(row, d, a, b), train)[1] for row in stops]
    stats = [tuple(np.mean([e[i][j] for e in each], axis=0) for j in range(2)) for i in range(2)]
    guesses, _ = forward(parts, test, stats)
    return stats, guesses


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        steps, skip, cycle, d, a, b, n, m = (int(v) for v in data[at:at + 8])
        at += 8
        size = d * a + 2 * a + a * b + 2 * b + b + 1
        run = np.array(data[at:at + steps * size], dtype=np.float64).reshape(steps, size)
        at += steps * size
        train = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        test = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        stats, guesses = average_late_runs(run, skip, cycle, d, a, b, train, test)
        for mean, var in stats:
            print(" ".join("%.8f" % v for v in mean))
            print(" ".join("%.8f" % v for v in var))
        print(" ".join("%.8f" % v for v in guesses))


main()
