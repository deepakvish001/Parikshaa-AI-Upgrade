import sys
import math


def squash(u):
    if u >= 0:
        return 1.0 / (1.0 + math.exp(-u))
    e = math.exp(u)
    return e / (1.0 + e)


def main():
    data = iter(sys.stdin.read().split())

    def table(rows, cols):
        return [[float(next(data)) for _ in range(cols)] for _ in range(rows)]

    for _ in range(int(next(data))):
        n, d, h = [int(next(data)) for _ in range(3)]
        rho, lam = float(next(data)), float(next(data))
        X, W, b, V, c = table(n, d), table(d, h), table(1, h)[0], table(h, d), table(1, d)[0]
        on, off, wrong = [], [], []
        pic = 0.0
        for x in X:
            score = [sum(x[p] * W[p][j] for p in range(d)) + b[j] for j in range(h)]
            on.append([squash(u) for u in score])
            off.append([squash(-u) for u in score])
            wrong.append([sum(on[-1][j] * V[j][p] for j in range(h)) + c[p] - x[p] for p in range(d)])
            pic += sum(e * e for e in wrong[-1]) / (2 * n)
        fine, rates, for_b, for_W = 0.0, [], [], [[] for _ in range(d)]
        for j in range(h):
            r = sum(row[j] for row in on) / n
            rest = sum(row[j] for row in off) / n
            rates.append(r)
            fine += lam * (rho * (math.log(rho) - math.log(r)) + (1 - rho) * (math.log(1 - rho) - math.log(rest)))
            pull = lam * ((1 - rho) / rest - rho / r)
            down = []
            for i in range(n):
                slope = on[i][j] * off[i][j]
                down.append((sum(wrong[i][p] * V[j][p] for p in range(d)) * slope + pull * slope) / n)
            for_b.append(sum(down))
            for p in range(d):
                for_W[p].append(sum(down[i] * X[i][p] for i in range(n)))
        print("%.8f %.8f" % (pic, fine))
        for row in [rates, for_b] + for_W:
            print(" ".join("%.8f" % v for v in row))


main()
