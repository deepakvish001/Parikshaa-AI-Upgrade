import sys
import math


def solve(x, mate, T):
    n, d = len(x), len(x[0])
    size = [math.sqrt(sum(v * v for v in r)) for r in x]
    z = [[v / s for v in r] for r, s in zip(x, size)]
    score = [[sum(a * b for a, b in zip(z[i], z[j])) / T for j in range(n)] for i in range(n)]
    loss, share = 0.0, []
    for i in range(n):
        top = max(score[i][j] for j in range(n) if j != i)
        w = [0.0 if j == i else math.exp(score[i][j] - top) for j in range(n)]
        total = sum(w)
        share.append([v / total for v in w])
        loss += (top + math.log(total) - score[i][mate[i]]) / n
    grad = []
    for a in range(n):
        row = []
        for c in range(d):
            dz = [((1.0 if e == c else 0.0) - z[a][e] * z[a][c]) / size[a] for e in range(d)]
            ds = [sum(p * q for p, q in zip(dz, z[j])) / T for j in range(n)]
            change = 0.0
            for i in range(n):
                if i == a:
                    change += sum(share[a][j] * ds[j] for j in range(n) if j != a) - ds[mate[a]]
                else:
                    change += share[i][a] * ds[i]
                    if mate[i] == a:
                        change -= ds[i]
            row.append(change / n)
        grad.append(row)
    return loss, grad


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, T = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        mate = [int(v) for v in data[at:at + n]]
        at += n
        x = []
        for _ in range(n):
            x.append([float(v) for v in data[at:at + d]])
            at += d
        loss, grad = solve(x, mate, T)
        print("%.6f" % loss)
        for row in grad:
            print(" ".join("%.6f" % v for v in row))


main()
