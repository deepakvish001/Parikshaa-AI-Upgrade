import sys
import numpy as np


def focal_report(logits, targets, alpha, gamma, easy):
    used = targets >= 0
    z, y = logits[used], targets[used]
    m = np.where(y == 1, z, -z)
    np.seterr(all="ignore")
    p = 1 / (1 + np.exp(-m))
    plain = -np.log(p)
    miss = 1 - p
    focal = np.where(y == 1, alpha, 1 - alpha) * miss ** gamma * plain
    soft = (y == 0) & (miss < easy)
    f_all, p_all = focal.sum(), plain.sum()
    loss = f_all / max(int((y == 1).sum()), 1)
    f_share = focal[soft].sum() / f_all if f_all >= 1e-12 else 0.0
    p_share = plain[soft].sum() / p_all if p_all >= 1e-12 else 0.0
    return loss, f_share, p_share


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, c = int(data[at]), int(data[at + 1])
        alpha, gamma, easy = (float(v) for v in data[at + 2:at + 5])
        at += 5
        logits = np.array(data[at:at + a * c], dtype=np.float64).reshape(a, c)
        at += a * c
        targets = np.array(data[at:at + a * c], dtype=np.int64).reshape(a, c)
        at += a * c
        print("%.6f %.6f %.6f" % tuple(focal_report(logits, targets, alpha, gamma, easy)))


main()
