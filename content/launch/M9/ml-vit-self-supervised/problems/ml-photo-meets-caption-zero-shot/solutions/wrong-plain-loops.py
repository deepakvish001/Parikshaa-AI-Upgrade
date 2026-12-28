import sys
import math
import numpy as np


def match_and_name(photos, captions, field, s, cap, prompts):
    def unit(v):
        size = math.sqrt(sum(x * x for x in v))
        return [x / size for x in v]

    def dot(a, b):
        return sum(x * y for x, y in zip(a, b))

    def log_shares(row):
        top = max(row)
        whole = top + math.log(sum(math.exp(x - top) for x in row))
        return [x - whole for x in row]

    alpha = min(math.exp(s), cap)
    field = field.tolist()
    p = [unit(v) for v in photos.tolist()]
    c = [unit(v) for v in captions.tolist()]
    n = len(p)
    total = 0.0
    for i in range(n):
        across = [alpha * dot(p[i], c[j]) for j in range(n)]
        down = [alpha * dot(p[j], c[i]) for j in range(n)]
        mates = [j for j in range(n) if field[j] == field[i]]
        for j in mates:
            total -= (log_shares(across)[j] + log_shares(down)[j]) / len(mates)
    crops = []
    for group in prompts.tolist():
        rows = [unit(v) for v in group]
        crops.append(unit([sum(col) / len(rows) for col in zip(*rows)]))
    names, sure = [], []
    for a in p:
        near = [dot(a, b) for b in crops]
        best = max(near)
        k = next(i for i, x in enumerate(near) if x >= best - 1e-9)
        names.append(k)
        sure.append(math.exp(log_shares([alpha * x for x in near])[k]))
    return total / (2 * n), names, sure


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k, m = (int(x) for x in data[at:at + 4])
        s, cap = float(data[at + 4]), float(data[at + 5])
        at += 6
        field = np.array(data[at:at + n], dtype=np.int64)
        at += n
        size = (2 * n + k * m) * d
        rows = np.array(data[at:at + size], dtype=np.float64).reshape(-1, d)
        at += size
        loss, names, sure = match_and_name(rows[:n], rows[n:2 * n], field, s, cap, rows[2 * n:].reshape(k, m, d))
        print("%.6f" % loss)
        print(" ".join("%d" % x for x in names))
        print(" ".join("%.6f" % x for x in sure))


main()
