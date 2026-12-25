import sys
import numpy as np


def collect_cash(cash, shifts, counters):
    block = np.ix_(np.sort(shifts), np.sort(counters))
    taken = cash[block]
    cash[block] = 0
    return taken


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    pos = 1
    for _ in range(int(data[0])):
        h, w, p, q = data[pos:pos + 4].tolist()
        pos += 4
        cash = data[pos:pos + h * w].reshape(h, w).copy()
        pos += h * w
        shifts = data[pos:pos + p].copy()
        pos += p
        counters = data[pos:pos + q].copy()
        pos += q
        taken = collect_cash(cash, shifts, counters)
        if np.shares_memory(taken, cash):
            print("taken shares memory with cash")
        else:
            print(*np.asarray(taken).ravel().tolist())
        for row in cash.tolist():
            print(*row)


main()
