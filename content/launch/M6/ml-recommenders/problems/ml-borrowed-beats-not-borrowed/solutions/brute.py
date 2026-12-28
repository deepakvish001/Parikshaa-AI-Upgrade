import sys


def share(x):
    if x > 0:
        return math.exp(-x) / (1 + math.exp(-x))
    return 1 / (1 + math.exp(x))


def cost(x):
    if x > 0:
        return math.log1p(math.exp(-x))
    return -x + math.log1p(math.exp(x))


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, f, s = (int(x) for x in data[at:at + 4])
        rate, reg = float(data[at + 4]), float(data[at + 5])
        at += 6
        P, Q = [], []
        for table, rows in ((P, n), (Q, m)):
            for _ in range(rows):
                table.append([float(x) for x in data[at:at + f]])
                at += f
        whole = 0.0
        for _ in range(s):
            u, i, j = (int(x) for x in data[at:at + 3])
            at += 3
            p, a, b = P[u], Q[i], Q[j]
            x = dot(p, a) - dot(p, b)
            g = share(x)
            whole += cost(x)
            P[u] = [p[z] + rate * (g * (a[z] - b[z]) - reg * p[z]) for z in range(f)]
            Q[i] = [a[z] + rate * (g * p[z] - reg * a[z]) for z in range(f)]
            Q[j] = [b[z] + rate * (-g * p[z] - reg * b[z]) for z in range(f)]
        values = []
        for u in range(n):
            row = data[at:at + m]
            at += m
            points = pairs = 0
            for i in range(m):
                for j in range(m):
                    if row[i] == "1" and row[j] == "0":
                        gap = dot(P[u], Q[i]) - dot(P[u], Q[j])
                        pairs += 1
                        points += 0.5 if abs(gap) <= 1e-9 else 1 if gap > 0 else 0
            if pairs:
                values.append(points / pairs)
        print("%.6f %.6f" % (whole / s, sum(values) / len(values) if values else 0.5))
        for row in P + Q:
            print(" ".join("%.6f" % (x + 0.0) for x in row))


import math

main()
