import sys


def worth(P, R, gamma, habit):
    n = len(R)
    rows = []
    for s in range(n):
        chances = P[s][habit[s]]
        rows.append([(1.0 if s == j else 0.0) - gamma * chances[j] for j in range(n)] + [float(R[s][habit[s]])])
    for c in range(n):
        p = max(range(c, n), key=lambda i: abs(rows[i][c]))
        rows[c], rows[p] = rows[p], rows[c]
        for i in range(n):
            if i != c and rows[i][c] != 0.0:
                f = rows[i][c] / rows[c][c]
                for j in range(c, n + 1):
                    rows[i][j] -= f * rows[c][j]
    return [rows[i][n] / rows[i][i] for i in range(n)]


def improve_habits(P, R, gamma, start):
    habit = list(start)
    rounds = 0
    while True:
        rounds += 1
        V = worth(P, R, gamma, habit)
        new = []
        for s in range(len(R)):
            scores = []
            for a in range(len(R[s])):
                later = 0.0
                for chance, v in zip(P[s][a], V):
                    later += chance * v
                scores.append(R[s][a] + gamma * later)
            pick = habit[s]
            if max(scores) - scores[pick] > 1e-7:
                pick = next(a for a in range(len(scores)) if scores[a] >= max(scores) - 1e-7)
            new.append(pick)
        if new == habit:
            return rounds, habit, V
        habit = new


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
        start = [int(x) for x in data[at:at + S]]
        at += S
        rounds, habit, V = improve_habits(P, R, gamma, start)
        print(rounds)
        print(" ".join(str(h) for h in habit))
        print(" ".join("%.6f" % (v + 0.0) for v in V))


main()
