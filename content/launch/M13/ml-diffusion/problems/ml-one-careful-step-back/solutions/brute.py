import sys
import math


def walk_back(x, A, c, betas, noise):
    N, D, T = len(x), len(c), len(betas)
    x = [row[:] for row in x]
    wildest = [0.0] * T
    for day in range(T, 0, -1):
        before = 1.0
        for b in betas[:day - 1]:
            before *= 1 - b
        b = betas[day - 1]
        after = before * (1 - b)
        for i in range(N):
            old = x[i]
            new = []
            for j in range(D):
                e = day / T * c[j]
                for k in range(D):
                    e += old[k] * A[k][j]
                g = (old[j] - math.sqrt(1 - after) * e) / math.sqrt(after)
                wildest[day - 1] = max(wildest[day - 1], abs(g))
                g = max(-1.0, min(1.0, g))
                if day == 1:
                    new.append(g)
                    continue
                m = (math.sqrt(before) * b * g + math.sqrt(1 - b) * (1 - before) * old[j]) / (1 - after)
                new.append(m + math.sqrt(b) * noise[day - 1][i][j])
            x[i] = new
    return x, wildest


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        got = [[float(v) for v in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return got

    for _ in range(int(data[0])):
        N, D, T = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        A = table(D, D)
        c = table(1, D)[0]
        betas = table(1, T)[0]
        x = table(N, D)
        noise = [table(N, D) for _ in range(T)]
        photos, wildest = walk_back(x, A, c, betas, noise)
        for row in photos + [wildest]:
            print(" ".join("%.6f" % v for v in row))


main()
