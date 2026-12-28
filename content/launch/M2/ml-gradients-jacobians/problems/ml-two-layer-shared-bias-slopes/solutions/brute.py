import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = [[float(v) for v in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, d, m, k, p, q = map(int, data[at:at + 6])
        at += 6
        X, Y, W1, b1, W2, b2 = table(n, d), table(n, k), table(d, m), table(1, p), table(m, k), table(1, q)
        parts = [("W1", W1), ("b1", b1), ("W2", W2), ("b2", b2)]

        def run(name, r, c):
            """The loss and its slope by one parameter: every value travels with its own change."""
            total = change = 0.0
            for x, y in zip(X, Y):
                hidden = []
                for u in range(m):
                    z = sum(x[a] * W1[a][u] for a in range(d)) + b1[0][u if p > 1 else 0]
                    dz = 0.0
                    if name == "W1" and c == u:
                        dz = x[r]
                    if name == "b1" and (p == 1 or c == u):
                        dz = 1.0
                    hidden.append((math.tanh(z), dz / math.cosh(z) ** 2))
                for j in range(k):
                    s = sum(hidden[u][0] * W2[u][j] for u in range(m)) + b2[0][j if q > 1 else 0]
                    ds = sum(hidden[u][1] * W2[u][j] for u in range(m))
                    if name == "W2" and c == j:
                        ds += hidden[r][0]
                    if name == "b2" and (q == 1 or c == j):
                        ds += 1.0
                    if s > 0:
                        value, chance = s + math.log1p(math.exp(-s)), 1 / (1 + math.exp(-s))
                    else:
                        value, chance = math.log1p(math.exp(s)), math.exp(s) / (1 + math.exp(s))
                    total += value - y[j] * s
                    change += (chance - y[j]) * ds
            return total / n, change / n

        print("%.6f" % run("", 0, 0)[0])
        for name, P in parts:
            for r in range(len(P)):
                print(" ".join("%.6f" % run(name, r, c)[1] for c in range(len(P[0]))))


main()
