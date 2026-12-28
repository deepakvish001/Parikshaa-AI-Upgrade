import sys
import numpy as np


def stock_report(truth, levels, taus):
    gap = truth[:, None] - levels
    loss = np.where(gap >= 0, taus * gap, (taus - 1) * gap).mean(axis=0)
    enough = (levels >= truth[:, None]).mean(axis=0)
    rising = levels[:, np.argsort(taus)]
    odd = (rising[:, 1:] < rising[:, :-1]).any(axis=1)
    return loss, enough, int(odd.sum())


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        taus = data[at:at + q]
        at += q
        table = data[at:at + n * (q + 1)].reshape(n, q + 1)
        at += n * (q + 1)
        loss, enough, odd = stock_report(table[:, 0], table[:, 1:], taus)
        for pair in zip(loss, enough):
            print("%.6f %.6f" % pair)
        print(odd)


main()
