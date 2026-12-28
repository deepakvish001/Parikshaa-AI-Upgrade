import sys
import numpy as np


def hunt_scores(S, moves, points, alpha, gamma, lam):
    V = [0.0] * S
    g = gamma * lam
    prints, paid = {}, {}
    scale, total = 1.0, 0.0
    for (s, z), r in zip(moves.tolist(), points.tolist()):
        if s in prints:
            V[s] += alpha * prints[s] * (total - paid[s])
        d = r - V[s]
        if z >= 0:
            if z in prints and z != s:
                V[z] += alpha * prints[z] * (total - paid[z])
                paid[z] = total
            d += gamma * V[z]
        prints[s] = prints.get(s, 0.0) + 1 / scale
        paid[s] = total
        total += d * scale
        scale *= g
        if z < 0 or scale < 1e-5:
            for x, w in prints.items():
                V[x] += alpha * w * (total - paid[x])
            if z < 0:
                prints = {}
            else:
                prints = {x: w * scale for x, w in prints.items() if w * scale > 1e-17}
            paid = dict.fromkeys(prints, 0.0)
            scale, total = 1.0, 0.0
    for x, w in prints.items():
        V[x] += alpha * w * (total - paid[x])
    return np.array(V)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, n = int(data[at]), int(data[at + 1])
        alpha, gamma, lam = (float(x) for x in data[at + 2:at + 5])
        at += 5
        rows = np.array(data[at:at + 3 * n], dtype=np.int64).reshape(n, 3)
        at += 3 * n
        V = hunt_scores(S, rows[:, [0, 2]], rows[:, 1].astype(np.float64), alpha, gamma, lam)
        print(" ".join("%.6f" % x for x in V))


main()
