import sys
import math


def pick_model(n, d, shapes, ks, logliks):
    counts, bics = [], []
    best = 0
    for i in range(len(shapes)):
        k = ks[i]
        matrix = 0
        for row in range(d):
            if shapes[i] in ("full", "tied"):
                matrix += row + 1
            elif shapes[i] == "diag" or row == 0:
                matrix += 1
        matrices = 1 if shapes[i] == "tied" else k
        p = (k - 1) + k * d + matrices * matrix
        value = p * math.log(n) - 2 * logliks[i]
        counts.append(p)
        bics.append(value)
        if value < bics[best] or (value == bics[best] and p < counts[best]):
            best = i
    return best, counts, bics


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        shapes = data[at:at + 3 * m:3]
        ks = [int(v) for v in data[at + 1:at + 3 * m:3]]
        logliks = [float(v) for v in data[at + 2:at + 3 * m:3]]
        at += 3 * m
        best, counts, bics = pick_model(n, d, shapes, ks, logliks)
        print(best)
        for p, value in zip(counts, bics):
            print("%d %.6f" % (p, value))


main()
