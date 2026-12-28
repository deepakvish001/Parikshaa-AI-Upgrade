import sys
import math


def one_way(scores, mine, other):
    counted = [i for i, p in enumerate(mine) if p in other]
    loss = 0.0
    slope = [[0.0] * len(other) for _ in mine]
    for i in counted:
        row = scores[i]
        top = max(row)
        whole = top + math.log(sum(math.exp(v - top) for v in row))
        partners = [j for j, q in enumerate(other) if q == mine[i]]
        for j in partners:
            loss += (whole - row[j]) / len(partners) / len(counted)
            slope[i][j] -= 1.0 / len(partners) / len(counted)
        for j, v in enumerate(row):
            slope[i][j] += math.exp(v - whole) / len(counted)
    return loss, slope


def partner_loss(A, B, ida, idb, heat):
    la = [math.sqrt(sum(v * v for v in r)) for r in A]
    lb = [math.sqrt(sum(v * v for v in r)) for r in B]
    U = [[v / k for v in r] for r, k in zip(A, la)]
    V = [[v / k for v in r] for r, k in zip(B, lb)]
    S = [[sum(p * q for p, q in zip(u, v)) / heat for v in V] for u in U]
    left, ga = one_way(S, ida, idb)
    right, gb = one_way([list(c) for c in zip(*S)], idb, ida)
    dim = len(A[0])
    ua = [[0.0] * dim for _ in A]
    vb = [[0.0] * dim for _ in B]
    for i in range(len(A)):
        for j in range(len(B)):
            g = 0.5 * (ga[i][j] + gb[j][i]) / heat
            for c in range(dim):
                ua[i][c] += g * V[j][c]
                vb[j][c] += g * U[i][c]
    result = []
    for grads, units, lengths in ((ua, U, la), (vb, V, lb)):
        table = []
        for g, u, k in zip(grads, units, lengths):
            along = sum(p * q for p, q in zip(g, u))
            table.append([(p - along * q) / k for p, q in zip(g, u)])
        result.append(table)
    return 0.5 * (left + right), result[0], result[1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, dim, heat = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        ida = [int(x) for x in data[at:at + n]]
        at += n
        idb = [int(x) for x in data[at:at + m]]
        at += m
        rows = []
        for _ in range(n + m):
            rows.append([float(x) for x in data[at:at + dim]])
            at += dim
        loss, ga, gb = partner_loss(rows[:n], rows[n:], ida, idb, heat)
        print("%.8f" % loss)
        for row in ga + gb:
            print(" ".join("%.8f" % (v + 0.0) for v in row))


main()
