import sys
import math


def spread(x):
    mean = math.fsum(x) / len(x)
    return mean, math.sqrt(math.fsum((v - mean) ** 2 for v in x) / len(x) + 1e-5)


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        L, n, d, V = map(int, lines[at].split())
        at += 1

        def table(rows):
            nonlocal at
            at += rows
            return [list(map(float, r.split())) for r in lines[at - rows:at]]

        R = [table(n) for _ in range(L + 1)]
        g, b = table(2)
        U = table(V)
        for i in range(n):
            readings = []
            for j in range(L + 1):
                mean, s = spread(R[j][i])
                x = [g[c] * (R[j][i][c] - mean) / s + b[c] for c in range(d)]
                readings.append([sum(p * q for p, q in zip(x, row)) for row in U])
            firsts = [r.index(max(r)) for r in readings]
            A = firsts[-1]
            desk = next(j for j in range(L + 1) if all(f == A for f in firsts[j:]))
            chances = []
            for r in readings:
                top = max(r)
                chances.append(math.exp(r[A] - top) / math.fsum(math.exp(v - top) for v in r))
            B = min((v for v in range(V) if v != A), key=lambda v: (-readings[-1][v], v))
            _, s = spread(R[L][i])
            shares = []
            for j in range(L + 1):
                part = R[j][i] if j == 0 else [p - q for p, q in zip(R[j][i], R[j - 1][i])]
                mean = math.fsum(part) / d
                shares.append(math.fsum((part[c] - mean) / s * g[c] * (U[A][c] - U[B][c]) for c in range(d)))
            shares.append(math.fsum(b[c] * (U[A][c] - U[B][c]) for c in range(d)))
            print(desk)
            print(" ".join("%.6f" % x for x in chances))
            print(" ".join("%.6f" % x for x in shares))


main()
