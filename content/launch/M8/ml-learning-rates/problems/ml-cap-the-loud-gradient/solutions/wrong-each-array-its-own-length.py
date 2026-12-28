import sys
import numpy as np


def cap_both_ways(grads, wall, limit):
    walled = [np.clip(g, -wall, wall) for g in grads]
    norm = np.sqrt(sum(float(np.sum(g * g)) for g in grads))
    factor = limit / norm if norm > limit else 1.0
    short = [g * min(1.0, limit / max(float(np.sqrt(np.sum(g * g))), 1e-300)) for g in grads]
    if norm == 0:
        return walled, short, 1.0
    other = np.sqrt(sum(float(np.sum(h * h)) for h in walled))
    both = sum(float(np.sum(g * h)) for g, h in zip(grads, walled))
    return walled, short, both / (norm * other)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, wall, limit = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        grads = []
        for _ in range(k):
            r, c = int(data[at]), int(data[at + 1])
            size = r * c if c > 0 else r
            at += 2
            flat = np.array(data[at:at + size], dtype=np.float64)
            at += size
            grads.append(flat.reshape(r, c) if c > 0 else flat)
        old = [g.copy() for g in grads]
        walled, short, cosine = cap_both_ways(grads, wall, limit)
        if not all(np.array_equal(a, b) for a, b in zip(old, grads)):
            print("the inputs were changed")
        print("%.8f" % cosine)
        for result in (walled, short):
            if [np.shape(a) for a in result] != [a.shape for a in old]:
                print("wrong shapes")
            for a in result:
                print(" ".join("%.8f" % (x + 0.0) for x in np.ravel(a)))


main()
