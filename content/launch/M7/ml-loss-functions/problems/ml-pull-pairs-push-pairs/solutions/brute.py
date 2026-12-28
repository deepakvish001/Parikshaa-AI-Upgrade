import sys
import math


def pair_loss(vecs, i, j, same, gap):
    m = len(i)
    loss = 0.0
    slope = [[0.0] * len(vecs[0]) for _ in vecs]
    for a, b, s in zip(i, j, same):
        diff = [p - q for p, q in zip(vecs[a], vecs[b])]
        d = math.sqrt(sum(v * v for v in diff))
        if s == 1:
            loss += d * d
            rate = 2.0
        elif d < gap:
            loss += (gap - d) ** 2
            rate = -2.0 * (gap - d) / d if d > 0 else 0.0
        else:
            continue
        for c, v in enumerate(diff):
            slope[a][c] += rate * v / m
            slope[b][c] -= rate * v / m
    return loss / m, slope


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, dim, m, gap = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        vecs = []
        for _ in range(n):
            vecs.append([float(x) for x in data[at:at + dim]])
            at += dim
        pairs = [int(x) for x in data[at:at + 3 * m]]
        at += 3 * m
        loss, slope = pair_loss(vecs, pairs[0::3], pairs[1::3], pairs[2::3], gap)
        print("%.8f" % loss)
        for row in slope:
            print(" ".join("%.8f" % (v + 0.0) for v in row))


main()
