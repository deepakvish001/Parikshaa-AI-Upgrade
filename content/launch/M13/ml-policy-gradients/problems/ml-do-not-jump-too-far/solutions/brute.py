import sys
import math


def log_chances(x, theta):
    z = [sum(x[k] * theta[k][j] for k in range(len(x))) for j in range(len(theta[0]))]
    top = max(z)
    total = top + math.log(math.fsum(math.exp(v - top) for v in z))
    return [v - total for v in z]


def distance(turns, theta):
    parts = []
    for a, old, _, x in turns:
        gap = log_chances(x, theta)[a] - old
        parts.append(math.exp(gap) - 1 - gap)
    return math.fsum(parts) / len(parts)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, A, epochs, size = (int(v) for v in data[at:at + 5])
        lr, c, limit = (float(v) for v in data[at + 5:at + 8])
        at += 8
        turns = []
        for _ in range(n):
            row = data[at:at + 3 + d]
            at += 3 + d
            turns.append((int(row[0]), float(row[1]), float(row[2]), [float(v) for v in row[3:]]))
        theta = [[float(v) for v in data[at + k * A:at + (k + 1) * A]] for k in range(d)]
        at += d * A
        kept = 0
        while kept < epochs:
            new = [row[:] for row in theta]
            first = 0
            while first < n:
                block = turns[first:first + size]
                up = [[0.0] * A for _ in range(d)]
                for a, old, good, x in block:
                    logs = log_chances(x, new)
                    r = math.exp(logs[a] - old)
                    if good > 0 and r > 1 + c or good < 0 and r < 1 - c:
                        continue
                    for j in range(A):
                        push = good * r * ((1.0 if j == a else 0.0) - math.exp(logs[j]))
                        for k in range(d):
                            up[k][j] += push * x[k] / len(block)
                for k in range(d):
                    for j in range(A):
                        new[k][j] += lr * up[k][j]
                first += size
            if distance(turns, new) > limit:
                break
            theta = new
            kept += 1
        print("%d %.6f" % (kept, distance(turns, theta)))
        print(" ".join("%.6f" % v for row in theta for v in row))


main()
