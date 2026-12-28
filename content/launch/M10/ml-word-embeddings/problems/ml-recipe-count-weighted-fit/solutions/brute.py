import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        R, C, d, steps = [int(x) for x in data[at:at + 4]]
        top, power, rate = [float(x) for x in data[at + 4:at + 7]]
        at += 7

        def table(rows, cols):
            nonlocal at
            got = []
            for _ in range(rows):
                got.append([float(x) for x in data[at:at + cols]])
                at += cols
            return got

        X = table(R, C)
        # each ingredient and each cooking word is one list: its vector, then its extra number
        W = table(R, d)
        for row, extra in zip(W, table(1, R)[0]):
            row.append(extra)
        U = table(C, d)
        for row, extra in zip(U, table(1, C)[0]):
            row.append(extra)
        HW = [[1.0] * (d + 1) for _ in range(R)]
        HU = [[1.0] * (d + 1) for _ in range(C)]
        losses = []
        for step in range(steps + 1):
            GW = [[0.0] * (d + 1) for _ in range(R)]
            GU = [[0.0] * (d + 1) for _ in range(C)]
            loss = 0.0
            for i in range(R):
                for j in range(C):
                    x = X[i][j]
                    if x <= 0:
                        continue
                    f = 1.0 if x >= top else math.pow(x / top, power)
                    miss = W[i][d] + U[j][d] - math.log(x)
                    for q in range(d):
                        miss += W[i][q] * U[j][q]
                    loss += f * miss * miss
                    pull = 2.0 * f * miss
                    for q in range(d):
                        GW[i][q] += pull * U[j][q]
                        GU[j][q] += pull * W[i][q]
                    GW[i][d] += pull
                    GU[j][d] += pull
            losses.append(loss)
            if step == steps:
                break
            for T, G, H in ((W, GW, HW), (U, GU, HU)):
                for row, g, h in zip(T, G, H):
                    for q in range(d + 1):
                        h[q] += g[q] * g[q]
                        row[q] -= rate * g[q] / math.sqrt(h[q])
        print(" ".join("%.6f" % x for x in losses))
        for T in (W, U):
            for row in T:
                print(" ".join("%.6f" % x for x in row[:d]))
            print(" ".join("%.6f" % row[d] for row in T))


main()
