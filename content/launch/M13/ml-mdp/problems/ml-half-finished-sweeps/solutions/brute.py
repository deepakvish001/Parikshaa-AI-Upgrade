import sys


def run_plan(P, R, gamma, V, plan):
    V = [float(v) for v in V]
    S, A = len(R), len(R[0])

    def worth(s, a):
        return R[s][a] + gamma * sum(c * v for c, v in zip(P[s][a], V))

    out = []
    for word, k in plan:
        if word == "hold":
            chosen = []
            for s in range(S):
                row = [worth(s, a) for a in range(A)]
                chosen.append(min(a for a in range(A) if max(row) - row[a] <= 1e-7))
            for _ in range(k):
                V[:] = [worth(s, chosen[s]) for s in range(S)]
        elif word == "walk":
            for _ in range(k):
                for s in range(S):
                    V[s] = max(worth(s, a) for a in range(A))
        else:
            for _ in range(k):
                best = [max(worth(s, a) for a in range(A)) for s in range(S)]
                far = [abs(b - v) for b, v in zip(best, V)]
                s = min(i for i in range(S) if max(far) - far[i] <= 1e-7)
                V[s] = best[s]
        out.append(list(V))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, gamma, q = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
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
        V = [int(x) for x in data[at:at + S]]
        at += S
        plan = [(data[at + 2 * i], int(data[at + 2 * i + 1])) for i in range(q)]
        at += 2 * q
        for row in run_plan(P, R, gamma, V, plan):
            print(" ".join("%.6f" % (round(v, 6) + 0.0) for v in row))


main()
