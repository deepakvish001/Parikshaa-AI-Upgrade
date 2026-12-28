import sys
import math


def soft(x):
    # ln(1 + e^x)
    if x > 0:
        return x + math.log1p(math.exp(-x))
    return math.log1p(math.exp(x))


def sigmoid(x):
    if x >= 0:
        return 1.0 / (1.0 + math.exp(-x))
    return math.exp(x) / (1.0 + math.exp(x))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, d, n, k = [int(x) for x in data[at:at + 4]]
        p, rate = float(data[at + 4]), float(data[at + 5])
        at += 6
        weights = [float(x) ** p if float(x) > 0 else 0.0 for x in data[at:at + V]]
        at += V
        total = math.fsum(weights)
        tables = []
        for _ in range(2):
            rows = []
            for _ in range(V):
                rows.append([float(x) for x in data[at:at + d]])
                at += d
            tables.append(rows)
        A, C = tables
        GA = [[0.0] * d for _ in range(V)]
        GC = [[0.0] * d for _ in range(V)]
        loss = 0.0

        def meet(i, j, true):
            score = sum(x * y for x, y in zip(A[i], C[j]))
            slope = (sigmoid(score) - (1.0 if true else 0.0)) / n
            for q in range(d):
                GA[i][q] += slope * C[j][q]
                GC[j][q] += slope * A[i][q]
            return soft(-score) if true else soft(score)

        for _ in range(n):
            i, j = int(data[at]), int(data[at + 1])
            loss += meet(i, j, True)
            for word in data[at + 2:at + 2 + k]:
                u, run = float(word), 0.0
                for f in range(V):
                    run += weights[f] / total
                    if run > u:
                        break
                if f != j:
                    loss += meet(i, f, False)
            at += 2 + k
        print("%.6f" % (loss / n))
        for T, G in ((A, GA), (C, GC)):
            for x, g in zip(T, G):
                print(" ".join("%.6f" % (a - rate * b) for a, b in zip(x, g)))


main()
