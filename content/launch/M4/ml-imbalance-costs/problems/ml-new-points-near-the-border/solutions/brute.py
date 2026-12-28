import sys


def nearest(rows, i, others, count):
    far = []
    for o in others:
        if o != i:
            far.append((sum((a - b) ** 2 for a, b in zip(rows[i], rows[o])), o))
    far.sort()
    return [o for _, o in far[:count]]


def border_points(rows, sick, k, pick, gap):
    everyone = range(len(rows))
    ill = [i for i in everyone if sick[i] == 1]
    seeds = []
    for i in ill:
        healthy = sum(1 for o in nearest(rows, i, everyone, k) if sick[o] == 0)
        if 2 * healthy >= k and healthy < k:
            seeds.append(i)
    made = []
    if seeds:
        for j in range(len(pick)):
            s = seeds[j % len(seeds)]
            mates = nearest(rows, s, ill, k)
            y = rows[mates[pick[j] % len(mates)]]
            made.append([a + gap[j] * (b - a) / 100 for a, b in zip(rows[s], y)])
    return seeds, made


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d, k, m = data[at:at + 4]
        at += 4
        rows, sick = [], []
        for _ in range(n):
            rows.append(data[at:at + d])
            sick.append(data[at + d])
            at += d + 1
        pick = data[at:at + m]
        gap = data[at + m:at + 2 * m]
        at += 2 * m
        seeds, made = border_points(rows, sick, k, pick, gap)
        print(*([len(seeds)] + seeds))
        for row in made:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
