import sys
import numpy as np


def first_sure(orders, p, q, alpha, beta):
    e = len(orders)
    return np.zeros(e, dtype=int), np.zeros(e, dtype=int), np.zeros(e)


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
