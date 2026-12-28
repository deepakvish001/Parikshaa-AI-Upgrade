import sys


def spread(v):
    mean = sum(v) / len(v)
    return sum((a - mean) ** 2 for a in v) / len(v)


def best_question(x, y, leaf):
    n = len(y)
    whole = spread(y)
    found = []
    for c in range(len(x[0])):
        values = sorted(set(row[c] for row in x))
        for a, b in zip(values, values[1:]):
            left = [y[i] for i in range(n) if x[i][c] <= a]
            right = [y[i] for i in range(n) if x[i][c] > a]
            if len(left) < leaf or len(right) < leaf:
                continue
            fall = whole - (len(left) * spread(left) + len(right) * spread(right)) / n
            found.append((c, (a + b) / 2, fall))
    top = max([f[2] for f in found], default=0.0)
    if top <= 1e-7:
        return -1, 0.0, 0.0
    return min(f for f in found if f[2] >= top - 1e-7)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, leaf = (int(z) for z in data[at:at + 3])
        at += 3
        x = [[float(z) for z in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        y = [int(z) for z in data[at:at + n]]
        at += n
        print("%d %.6f %.6f" % best_question(x, y, leaf))


main()
