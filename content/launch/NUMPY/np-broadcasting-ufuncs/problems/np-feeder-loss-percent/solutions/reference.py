import sys
import numpy as np


def loss_report(sent, billed):
    def percent(s, b):
        out = np.full(s.shape, -1.0)
        np.divide(100 * (s - b), s, out=out, where=s > 0)
        return out

    monthly = percent(sent, billed)
    overall = percent(np.add.reduce(sent, axis=1), np.add.reduce(billed, axis=1))
    return monthly, overall


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    t = int(data[0])
    p = 1
    out = []
    for _ in range(t):
        f, m = int(data[p]), int(data[p + 1])
        p += 2
        sent = data[p:p + f * m].reshape(f, m).copy()
        p += f * m
        billed = data[p:p + f * m].reshape(f, m).copy()
        p += f * m
        keep = (sent.copy(), billed.copy())
        with np.errstate(divide="raise", invalid="raise"):
            monthly, overall = loss_report(sent, billed)
        if not (np.array_equal(sent, keep[0]) and np.array_equal(billed, keep[1])):
            out.append("an input was changed")
        for row in monthly.tolist():
            out.append(" ".join("%.2f" % v for v in row))
        out.append(" ".join("%.2f" % v for v in overall.tolist()))
    print("\n".join(out))


main()
