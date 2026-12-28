import sys


def solve(rows):
    n = len(rows)
    for c in range(n):
        p = max(range(c, n), key=lambda i: abs(rows[i][c]))
        rows[c], rows[p] = rows[p], rows[c]
        for i in range(n):
            if i != c and rows[i][c] != 0.0:
                f = rows[i][c] / rows[c][c]
                for j in range(c, n + 1):
                    rows[i][j] -= f * rows[c][j]
    return [rows[i][n] / rows[i][i] for i in range(n)]


def true_scores(P, R, gamma):
    n = len(R)
    pick = [0] * n
    while True:
        V = solve([[(1.0 if s == j else 0.0) - gamma * P[s][pick[s]][j] for j in range(n)] + [float(R[s][pick[s]])] for s in range(n)])
        total = [[R[s][a] + gamma * sum(c * v for c, v in zip(P[s][a], V)) for a in range(len(R[s]))] for s in range(n)]
        new = [pick[s] if max(total[s]) - total[s][pick[s]] < 1e-7 else total[s].index(max(total[s])) for s in range(n)]
        if new == pick:
            return V, [next(a for a, x in enumerate(row) if x >= max(row) - 0.001) for row in total]
        pick = new


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, gamma = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        P = []
        for s in range(S):
            P.append([])
            for a in range(A):
                P[s].append([int(x) / 100 for x in data[at:at + S]])
                at += S
        R = []
        for s in range(S):
            R.append([int(x) for x in data[at:at + A]])
            at += A
        V, levers = true_scores(P, R, gamma)
        print(" ".join("%.6f" % (v + 0.0) for v in V))
        print(" ".join(str(a) for a in levers))


main()
