import sys
import numpy as np


def network_bill(shape, layers):
    c, h, w = shape
    params, work = [], []
    for kind, *v in layers:
        if kind == "dense":
            out, b = v
            weights = out * c * h * w
            params.append(weights + out * b)
            work.append(weights)
            c, h, w = out, 1, 1
            continue
        if kind == "pool":
            k, s = v
            h, w = (h - k) // s + 1, (w - k) // s + 1
            params.append(0)
            work.append(0)
            continue
        out, k, s, p, b = v
        h, w = (h + 2 * p - k) // s + 1, (w + 2 * p - k) // s + 1
        weights = out * c * k * k
        params.append(weights + out * b)
        work.append(weights * h * w)
        c = out
    return np.array(params).astype(np.int32), np.array(work).astype(np.int32)


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        *shape, q = (int(v) for v in rows[at].split())
        layers = []
        for row in rows[at + 1:at + 1 + q]:
            kind, *v = row.split()
            layers.append((kind, *(int(x) for x in v)))
        at += 1 + q
        params, work = network_bill(tuple(shape), layers)
        params, work = [int(v) for v in params], [int(v) for v in work]
        for a, b in zip(params, work):
            print(a, b)
        print(sum(params), sum(work), params.index(max(params)) + 1, work.index(max(work)) + 1)


main()
