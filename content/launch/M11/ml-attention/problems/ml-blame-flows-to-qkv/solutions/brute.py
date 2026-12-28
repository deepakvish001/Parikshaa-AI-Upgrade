import sys
import math


def share_blame(Q, K, V, allow, G):
    n, m, d, p = len(Q), len(K), len(Q[0]), len(V[0])
    root = math.sqrt(d)
    dQ = [[0.0] * d for _ in range(n)]
    dK = [[0.0] * d for _ in range(m)]
    dV = [[0.0] * p for _ in range(m)]
    for i in range(n):
        heard = [j for j in range(m) if allow[i][j] == "1"]
        if not heard:
            continue
        score = {j: math.fsum(a * b for a, b in zip(Q[i], K[j])) / root for j in heard}
        weight = {}
        for j in heard:
            weight[j] = 1.0 / math.fsum(math.exp(min(700.0, score[u] - score[j])) for u in heard)
        for j in heard:
            for c in range(p):
                dV[j][c] += weight[j] * G[i][c]
        for j in heard:
            blame = 0.0
            for u in heard:
                react = weight[u] * ((1.0 if u == j else 0.0) - weight[j])
                blame += react * sum(G[i][c] * V[u][c] for c in range(p))
            for c in range(d):
                dQ[i][c] += blame * K[j][c] / root
                dK[j][c] += blame * Q[i][c] / root
    return dQ, dK, dV


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d, p = (int(x) for x in data[at:at + 4])
        at += 4
        tables = []
        for rows, wide in ((n, d), (m, d), (m, p), (n, 0), (n, p)):
            if wide == 0:
                tables.append(data[at:at + rows])
                at += rows
                continue
            got = []
            for _ in range(rows):
                got.append([float(x) for x in data[at:at + wide]])
                at += wide
            tables.append(got)
        for table in share_blame(*tables):
            for row in table:
                print(" ".join("%.6f" % x for x in row))


main()
