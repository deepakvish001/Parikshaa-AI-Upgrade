import sys
import numpy as np


def takings(qty, price, rent):
    return np.maximum(qty.astype(np.int64) * price - rent[:, np.newaxis], 0)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    pos = 1
    for _ in range(int(data[0])):
        m, n = int(data[pos]), int(data[pos + 1])
        pos += 2
        qty = data[pos:pos + m * n].reshape(m, n).astype(np.int32)
        pos += m * n
        price = data[pos:pos + n].astype(np.int32)
        pos += n
        rent = data[pos:pos + m].astype(np.int32)
        pos += m
        keep = (qty.copy(), price.copy(), rent.copy())
        out = takings(qty, price, rent)
        if not all(np.array_equal(a, b) for a, b in zip(keep, (qty, price, rent))):
            print("input changed")
        for row in out.tolist():
            print(*row)


main()
