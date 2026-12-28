import sys
import numpy as np


def run_plan(P, R, gamma, V, plan):
    V = V.astype(np.float64)
    S = len(V)
    out = []
    for word, k in plan:
        if word == "hold":
            Q = R + gamma * (P @ V)
            chosen = np.argmax(Q >= Q.max(axis=1, keepdims=True) - 1e-7, axis=1)
            rows, gains = P[np.arange(S), chosen], R[np.arange(S), chosen]
            for _ in range(k):
                V = gains + gamma * (rows @ V)
        elif word == "walk":
            for _ in range(k):
                for s in range(S):
                    V[s] = (R[s] + gamma * (P[s] @ V)).max()
        else:
            into = gamma * P.transpose(2, 0, 1)
            Q = R + gamma * (P @ V)
            order = np.argsort(-np.abs(Q.max(axis=1) - V), kind="stable")
            for i in range(k):
                step = Q.max(axis=1) - V
                s = int(order[i % S])
                V[s] += step[s]
                Q += step[s] * into[s]
        out.append(V.copy())
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, gamma, q = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        P = np.array(data[at:at + S * A * S], dtype=np.float64).reshape(S, A, S) / 100
        at += S * A * S
        R = np.array(data[at:at + S * A], dtype=np.int64).reshape(S, A)
        at += S * A
        V = np.array(data[at:at + S], dtype=np.int64)
        at += S
        plan = [(data[at + 2 * i], int(data[at + 2 * i + 1])) for i in range(q)]
        at += 2 * q
        for row in run_plan(P, R, gamma, V, plan):
            print(" ".join("%.6f" % (round(float(v), 6) + 0.0) for v in row))


main()
