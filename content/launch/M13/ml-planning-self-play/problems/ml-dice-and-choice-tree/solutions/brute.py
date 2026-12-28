import sys


def worth(i, parent, kind, weight, points):
    if kind[i] == 0:
        return points[i]
    below = [c for c in range(len(parent)) if parent[c] == i]
    values = [worth(c, parent, kind, weight, points) for c in below]
    if kind[i] == 1:
        return max(values)
    if kind[i] == 2:
        return min(values)
    total = sum(weight[c] for c in below)
    return sum(weight[c] / total * v for c, v in zip(below, values))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        rows = [data[at + k * n:at + (k + 1) * n] for k in range(4)]
        at += 4 * n
        parent, kind, weight = [[int(x) for x in row] for row in rows[:3]]
        points = [float(x) for x in rows[3]]
        value = worth(0, parent, kind, weight, points)
        go = -1
        if kind[0] == 1:
            go = min(c for c in range(n) if parent[c] == 0 and worth(c, parent, kind, weight, points) >= value - 1e-9)
        print("%.6f %d" % (value, go))


main()
