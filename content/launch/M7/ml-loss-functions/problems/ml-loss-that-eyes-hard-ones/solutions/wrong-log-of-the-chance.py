import sys
import numpy as np


def hard_first_loss(z, y, focus, share):
    side = np.where(y == 1, 1.0, -1.0)
    m = side * z
    cost = -np.log(1.0 / (1.0 + np.exp(-m)))
    wrong_log = -np.logaddexp(0.0, m)
    damp = np.where(y == 1, share, 1.0 - share) * np.exp(focus * wrong_log)
    count = max(1, int((y == 1).sum()))
    steep = damp * (np.exp(wrong_log) + focus * np.exp(-cost) * cost)
    return (damp * cost).sum() / count, -side * steep / count


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, focus, share = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        z = np.array(data[at:at + n], dtype=np.float64)
        at += n
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        loss, slopes = hard_first_loss(z, y, focus, share)
        print("%.8f" % loss)
        print(" ".join("%.8f" % (s + 0.0) for s in slopes))


main()
