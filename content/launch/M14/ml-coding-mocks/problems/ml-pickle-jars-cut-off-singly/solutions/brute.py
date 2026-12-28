import sys


def mix_of(group):
    total = len(group)
    return 1.0 - sum((group.count(k) / total) ** 2 for k in set(group))


def best_cut(x, y):
    n = len(y)
    found = []
    for c in range(len(x[0])):
        values = sorted(set(row[c] for row in x))
        for a, b in zip(values, values[1:]):
            h = (a + b) / 2
            left = [k for row, k in zip(x, y) if row[c] <= h]
            right = [k for row, k in zip(x, y) if row[c] > h]
            found.append((c, h, (len(left) * mix_of(left) + len(right) * mix_of(right)) / n))
    if not found:
        return -1, 0.0, mix_of(y)
    low = min(f[2] for f in found)
    return min(f for f in found if f[2] <= low + 1e-9)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, kinds = (int(z) for z in data[at:at + 3])
        at += 3
        x = [[float(z) for z in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        y = [int(z) for z in data[at:at + n]]
        at += n
        print("%d %.6f %.6f" % best_cut(x, y))


main()
