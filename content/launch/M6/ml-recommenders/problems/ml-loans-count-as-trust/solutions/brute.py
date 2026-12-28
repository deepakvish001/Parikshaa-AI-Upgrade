import sys


def solve(a, b):
    f = len(b)
    a = [a[i][:] + [b[i]] for i in range(f)]
    for c in range(f):
        best = max(range(c, f), key=lambda r: abs(a[r][c]))
        a[c], a[best] = a[best], a[c]
        for r in range(c + 1, f):
            g = a[r][c] / a[c][c]
            for j in range(c, f + 1):
                a[r][j] -= g * a[c][j]
    x = [0.0] * f
    for c in range(f - 1, -1, -1):
        x[c] = (a[c][f] - sum(a[c][j] * x[j] for j in range(c + 1, f))) / a[c][c]
    return x


def best_row(fixed, counts, alpha, lam):
    f = len(fixed[0])
    a = [[lam if i == j else 0.0 for j in range(f)] for i in range(f)]
    b = [0.0] * f
    for q, r in zip(fixed, counts):
        c = 1 + alpha * r
        for i in range(f):
            for j in range(f):
                a[i][j] += c * q[i] * q[j]
            if r > 0:
                b[i] += c * q[i]
    return solve(a, b)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        people, tools, f, m = (int(x) for x in data[at:at + 4])
        alpha, lam, sweeps = float(data[at + 4]), float(data[at + 5]), int(data[at + 6])
        at += 7
        table = [[0] * tools for _ in range(people)]
        for _ in range(m):
            table[int(data[at])][int(data[at + 1])] = int(data[at + 2])
            at += 3
        Q = [[float(x) for x in data[at + i * f:at + i * f + f]] for i in range(tools)]
        at += tools * f
        losses = []
        for _ in range(sweeps):
            P = [best_row(Q, table[u], alpha, lam) for u in range(people)]
            Q = [best_row(P, [table[u][i] for u in range(people)], alpha, lam) for i in range(tools)]
            loss = lam * sum(x * x for row in P + Q for x in row)
            for u in range(people):
                for i in range(tools):
                    r = table[u][i]
                    y = 1 if r > 0 else 0
                    loss += (1 + alpha * r) * (y - sum(a * b for a, b in zip(P[u], Q[i]))) ** 2
            losses.append(loss)
        for row in [losses] + P + Q:
            print(" ".join("%.6f" % (x + 0.0) for x in row))


main()
