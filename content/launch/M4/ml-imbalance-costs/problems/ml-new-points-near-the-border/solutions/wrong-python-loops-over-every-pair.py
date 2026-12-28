import sys
import numpy as np


def border_points(rows, sick, k, pick, gap):
    rows, sick = rows.tolist(), sick.tolist()
    ill = [i for i, s in enumerate(sick) if s == 1]
    seeds = []
    for i in ill:
        a = rows[i]
        dist = []
        for j, b in enumerate(rows):
            if j != i:
                s = 0
                for u, v in zip(a, b):
                    s += (u - v) * (u - v)
                dist.append((s, j))
        dist.sort()
        c = sum(1 for _, j in dist[:k] if sick[j] == 0)
        if 2 * c >= k and c < k:
            seeds.append(i)
    made = []
    if seeds:
        q = min(k, len(ill) - 1)
        for j in range(len(pick)):
            i = seeds[j % len(seeds)]
            a = rows[i]
            dist = sorted((sum((u - v) ** 2 for u, v in zip(a, rows[o])), o) for o in ill if o != i)
            b = rows[dist[pick[j] % q][1]]
            made.append([u + gap[j] / 100 * (v - u) for u, v in zip(a, b)])
    return np.array(seeds, dtype=int), made


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, k, m = (int(v) for v in data[at:at + 4])
        at += 4
        table = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        pick = data[at:at + m].copy()
        gap = data[at + m:at + 2 * m].copy()
        at += 2 * m
        seeds, made = border_points(table[:, :d].copy(), table[:, d].copy(), k, pick, gap)
        print(*([len(seeds)] + [int(s) for s in seeds]))
        for row in made:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
