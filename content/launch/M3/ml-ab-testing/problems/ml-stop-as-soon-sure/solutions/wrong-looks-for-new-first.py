import sys
import numpy as np


def first_sure(orders, p, q, alpha, beta):
    yes = np.log(q / p)[:, None]
    no = np.log((1 - q) / (1 - p))[:, None]
    step = np.where(orders == 1, yes, np.where(orders == 0, no, 0.0))
    score = np.cumsum(step, axis=1)
    high, low = np.log((1 - beta) / alpha), np.log(beta / (1 - alpha))
    out = (score >= high) | (score <= low)
    ended = out.any(axis=1)
    length = np.count_nonzero(orders >= 0, axis=1)
    above = score >= high
    at = np.where(above.any(axis=1), above.argmax(axis=1), np.where(ended, out.argmax(axis=1), length - 1))
    final = score[np.arange(len(orders)), at]
    verdict = np.where(ended, np.where(final > 0, 1, -1), 0)
    return verdict, at + 1, final


def main():
    data = sys.stdin.read().split()
    names = {1: "new", -1: "old", 0: "open"}
    at = 1
    out = []
    for _ in range(int(data[0])):
        e, alpha, beta = int(data[at]), float(data[at + 1]), float(data[at + 2])
        rows = data[at + 3:at + 3 + 3 * e]
        at += 3 + 3 * e
        p, q = np.array(rows[0::3], dtype=np.float64), np.array(rows[1::3], dtype=np.float64)
        orders = np.full((e, max(map(len, rows[2::3]))), -1, dtype=np.int64)
        for i, text in enumerate(rows[2::3]):
            orders[i, :len(text)] = np.frombuffer(text.encode(), dtype=np.uint8).astype(np.int64) - 48
        for v, used, s in zip(*first_sure(orders, p, q, alpha, beta)):
            out.append("%s %d %.9f" % (names[int(v)], used, s))
    print("\n".join(out))


main()
