import sys
import numpy as np


def pick_options(logp, lengths, right):
    q = len(right)
    return np.zeros(q, dtype=np.int64), np.zeros(q, dtype=np.int64), 0.0, 0.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        q, k, m = (int(x) for x in data[at:at + 3])
        at += 3
        right = data[at:at + q].astype(np.int64)
        at += q
        table = data[at:at + q * k * (m + 1)].reshape(q, k, m + 1)
        at += q * k * (m + 1)
        a, b, hit_a, hit_b = pick_options(table[:, :, 1:], table[:, :, 0].astype(np.int64), right)
        print(" ".join(str(int(x)) for x in a))
        print(" ".join(str(int(x)) for x in b))
        print("%.6f %.6f" % (hit_a, hit_b))


main()
