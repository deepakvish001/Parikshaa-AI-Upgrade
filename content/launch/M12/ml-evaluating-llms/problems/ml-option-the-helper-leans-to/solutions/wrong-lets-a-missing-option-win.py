import sys
import numpy as np


def pick_options(logp, lengths, right):
    real = np.arange(logp.shape[2]) < lengths[:, :, None]
    total = np.where(real, logp, 0.0).sum(axis=2)
    exists = lengths >= 0
    average = np.where(exists, total / np.maximum(lengths, 1), -np.inf)
    total = np.where(exists, total, -np.inf)
    by_total = total.argmax(axis=1)
    by_average = average.argmax(axis=1)
    return by_total, by_average, float((by_total == right).mean()), float((by_average == right).mean())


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
