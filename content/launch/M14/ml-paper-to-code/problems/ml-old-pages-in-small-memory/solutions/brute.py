import sys
import math


def feature(row):
    return [x + 1 if x > 0 else math.exp(x) for x in row]


def ask(row, M, z):
    f = feature(row)
    low = sum(a * b for a, b in zip(f, z))
    if low == 0:
        return [0.0] * len(M[0])
    return [sum(f[i] * M[i][c] for i in range(len(f))) / low for c in range(len(M[0]))]


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        H, n, d, m, L = [int(v) for v in rows[at].split()]
        beta = [float(v) for v in rows[at + 1].split()]
        at += 2
        for h in range(H):
            Q, K, V = [], [], []
            for i in range(n):
                row = [float(v) for v in rows[at + i].split()]
                Q.append(row[:d])
                K.append(row[d:2 * d])
                V.append(row[2 * d:])
            at += n
            M = [[0.0] * m for _ in range(d)]
            z = [0.0] * d
            gate = 1 / (1 + math.exp(-beta[h]))
            sizes, out = [], []
            for start in range(0, n, L):
                end = min(n, start + L)
                for i in range(start, end):
                    score = [sum(a * b for a, b in zip(Q[i], K[j])) / math.sqrt(d) for j in range(start, i + 1)]
                    top = max(score)
                    w = [math.exp(x - top) for x in score]
                    total = sum(w)
                    near = [sum(w[j - start] * V[j][c] for j in range(start, i + 1)) / total for c in range(m)]
                    old = ask(Q[i], M, z)
                    out.append([gate * a + (1 - gate) * b for a, b in zip(old, near)])
                change = [[0.0] * m for _ in range(d)]
                more = [0.0] * d
                for j in range(start, end):
                    f = feature(K[j])
                    old = ask(K[j], M, z)
                    for a in range(d):
                        more[a] += f[a]
                        for c in range(m):
                            change[a][c] += f[a] * (V[j][c] - old[c])
                sizes.append(math.sqrt(sum(x * x for row in change for x in row)))
                M = [[x + y for x, y in zip(p, q)] for p, q in zip(M, change)]
                z = [x + y for x, y in zip(z, more)]
            print(" ".join("%.8f" % x for x in sizes))
            print(" ".join("%.8f" % x for x in z))
            for row in out:
                print(" ".join("%.8f" % x for x in row))


main()
