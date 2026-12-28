import sys
import numpy as np


def price_of_chances(prob, happened, eps):
    safe = np.clip(prob, eps, 1 - eps)
    given = np.where(happened == 1, safe, 1 - safe)
    log_loss = -np.log(given).mean()
    brier = ((prob - happened) ** 2).mean()
    worst = int(np.argmin(np.round(np.where(happened == 1, prob, 1 - prob), 9)))
    return log_loss, brier, worst


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, eps = int(data[at]), float(data[at + 1])
        at += 2
        prob = np.array(data[at:at + n], dtype=np.float64)
        at += n
        happened = np.array(data[at:at + n], dtype=np.int64)
        at += n
        log_loss, brier, worst = price_of_chances(prob, happened, eps)
        print("%.6f %.6f %d" % (log_loss, brier, worst))


main()
