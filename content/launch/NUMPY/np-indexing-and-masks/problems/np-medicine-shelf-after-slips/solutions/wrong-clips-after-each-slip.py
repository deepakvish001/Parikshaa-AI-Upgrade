import sys
import numpy as np


def close_shelf(stock, med, qty, cap):
    total = stock.copy()
    for m, x in zip(med.tolist(), qty.tolist()):
        total[m] = min(max(int(total[m]) + x, 0), cap)
    low = np.flatnonzero(total < 0)
    high = np.flatnonzero(total > cap)
    return np.clip(total, 0, cap), low, high


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    pos = 1
    for _ in range(int(data[0])):
        n, k, cap = data[pos:pos + 3].tolist()
        pos += 3
        stock = data[pos:pos + n].copy()
        pos += n
        med = data[pos:pos + k].copy()
        pos += k
        qty = data[pos:pos + k].copy()
        pos += k
        keep = stock.copy(), med.copy(), qty.copy()
        night, low, high = close_shelf(stock, med, qty, cap)
        if not all(np.array_equal(a, b) for a, b in zip((stock, med, qty), keep)):
            print("input changed")
            continue
        print(*np.asarray(night).tolist())
        print(len(low), *np.asarray(low).tolist())
        print(len(high), *np.asarray(high).tolist())


main()
