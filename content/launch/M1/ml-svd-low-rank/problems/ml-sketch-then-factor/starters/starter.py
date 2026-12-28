import sys
import numpy as np


def sketch_layers(A, G, p, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n, l, p, k = [int(v) for v in data[at:at + 5]]
        at += 5
        A = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        G = np.array(data[at:at + n * l], dtype=np.float64).reshape(n, l)
        at += n * l
        s, lost = sketch_layers(A, G, p, k)
        row = [abs(round(float(v), 6)) for v in s] + [abs(round(float(lost), 6))]
        out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
