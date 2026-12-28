import sys
import numpy as np


def final_scores(marks, weights, value):
    b, n, d = marks.shape
    k = weights.shape[2]
    marks, weights, value = marks.tolist(), weights.tolist(), value.tolist()
    out = []
    for c in range(b):
        row = []
        for i in range(n):
            total = 0.0
            for s in range(k):
                skill = 0.0
                for p in range(d):
                    skill += marks[c][i][p] * weights[c][p][s]
                total += value[c][s] * skill
            row.append(total)
        out.append(row)
    return np.array(out)


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return part

    for _ in range(int(data[0])):
        b, n, d, k = [int(v) for v in take(4)]
        final = final_scores(take(b, n, d), take(b, d, k), take(b, k))
        for row in final:
            print(" ".join("%.4f" % (v + 0.0) for v in row))


main()
