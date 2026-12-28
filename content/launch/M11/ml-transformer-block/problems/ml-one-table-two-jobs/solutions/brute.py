import sys
import cmath


def loss_of(E, A, ids, target):
    V, d = len(E), len(A)
    total = 0
    for word, goal in zip(ids, target):
        h = [sum(E[word][i] * A[i][j] for i in range(d)) for j in range(d)]
        scores = [sum(h[j] * E[v][j] for j in range(d)) for v in range(V)]
        top = max(complex(s).real for s in scores)
        mass = sum(cmath.exp(s - top) for s in scores)
        total += cmath.log(mass) + top - scores[goal]
    return total / len(ids)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, d, n = (int(x) for x in data[at:at + 3])
        at += 3
        E = [[float(x) for x in data[at + v * d:at + v * d + d]] for v in range(V)]
        at += V * d
        A = [[float(x) for x in data[at + v * d:at + v * d + d]] for v in range(d)]
        at += d * d
        ids = [int(x) for x in data[at:at + n]]
        target = [int(x) for x in data[at + n:at + 2 * n]]
        at += 2 * n
        print("%.6f" % complex(loss_of(E, A, ids, target)).real)
        for v in range(V):
            row = []
            for j in range(d):
                keep = E[v][j]
                E[v][j] = complex(keep, 1e-30)
                row.append(complex(loss_of(E, A, ids, target)).imag / 1e-30)
                E[v][j] = keep
            print(" ".join("%.6f" % x for x in row))


main()
