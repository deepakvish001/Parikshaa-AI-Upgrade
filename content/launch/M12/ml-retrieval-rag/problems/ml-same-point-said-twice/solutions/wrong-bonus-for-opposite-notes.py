import sys
import numpy as np


def to_unit(rows):
    size = np.linalg.norm(rows, axis=-1, keepdims=True)
    return rows / np.where(size == 0, 1.0, size)


def pick_notes(query, notes, k, lam):
    unit = to_unit(notes)
    fit = unit @ to_unit(query)
    echo = np.zeros(len(notes))
    first = True
    free = np.ones(len(notes), dtype=bool)
    ids, values = [], []
    for _ in range(k):
        value = np.where(free, lam * fit - (1 - lam) * echo, -np.inf)
        i = int(np.argmax(value >= value.max() - 1e-9))
        ids.append(i)
        values.append(float(value[i]))
        free[i] = False
        echo = unit @ unit[i] if first else np.maximum(echo, unit @ unit[i])
        first = False
    return ids, values


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k, lam = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        query = np.array(data[at:at + d], dtype=np.float64)
        at += d
        notes = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        ids, values = pick_notes(query, notes, k, lam)
        print(*ids)
        print(" ".join("%.6f" % v for v in values))


main()
