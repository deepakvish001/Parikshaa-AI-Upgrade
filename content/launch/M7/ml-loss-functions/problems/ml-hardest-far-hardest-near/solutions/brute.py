import sys
import math


def hardest_triplets(points, runner, margin):
    n = len(points)
    found = []
    for a in range(n):
        friend = stranger = None
        for b in range(n):
            if b == a:
                continue
            far = sum((p - q) ** 2 for p, q in zip(points[a], points[b]))
            if runner[a] == runner[b]:
                if friend is None or far > friend[0]:
                    friend = (far, b)
            elif stranger is None or far < stranger[0]:
                stranger = (far, b)
        if friend is not None and stranger is not None:
            found.append((a, friend, stranger))
    slope = [[0.0] * len(points[0]) for _ in range(n)]
    loss = 0.0
    for a, (df, f), (ds, s) in found:
        df, ds = math.sqrt(df), math.sqrt(ds)
        cost = df - ds + margin
        if cost <= 0:
            continue
        loss += cost / len(found)
        for c in range(len(points[0])):
            if df > 0:
                step = (points[a][c] - points[f][c]) / df / len(found)
                slope[a][c] += step
                slope[f][c] -= step
            if ds > 0:
                step = (points[a][c] - points[s][c]) / ds / len(found)
                slope[a][c] -= step
                slope[s][c] += step
    return loss, len(found), slope


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, dim, margin = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        runner = [int(x) for x in data[at:at + n]]
        at += n
        points = []
        for _ in range(n):
            points.append([float(x) for x in data[at:at + dim]])
            at += dim
        loss, used, slope = hardest_triplets(points, runner, margin)
        print("%.8f %d" % (loss, used))
        for row in slope:
            print(" ".join("%.8f" % (v + 0.0) for v in row))


main()
