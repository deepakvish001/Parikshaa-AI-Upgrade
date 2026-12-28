import sys
import numpy as np


def column_scores(table, late, p):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, p = data[at:at + 3].tolist()
        at += 3
        table = data[at:at + n * d].reshape(n, d).copy()
        at += n * d
        late = data[at:at + n].copy()
        at += n
        base, scores, suspects = column_scores(table, late, p)
        suspects = [int(j) for j in suspects]
        out.append("%.6f" % base)
        out.append(" ".join("%.6f" % x for x in scores))
        out.append(" ".join(map(str, suspects)) if suspects else "-1")
    print("\n".join(out))


main()
