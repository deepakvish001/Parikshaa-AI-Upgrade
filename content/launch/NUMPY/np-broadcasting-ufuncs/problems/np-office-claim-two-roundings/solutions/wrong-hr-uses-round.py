import sys
import numpy as np


def claim_totals(paise):
    hr = np.round(paise / 100).astype(np.int64).sum(axis=1)
    bank = np.round(paise.sum(axis=1) / 100).astype(np.int64)
    return hr, bank


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    pos = 1
    for _ in range(int(data[0])):
        m, n = int(data[pos]), int(data[pos + 1])
        pos += 2
        paise = data[pos:pos + m * n].reshape(m, n).copy()
        pos += m * n
        keep = paise.copy()
        hr, bank = claim_totals(paise)
        if not np.array_equal(keep, paise):
            print("input changed")
        for a, b in zip(hr.tolist(), bank.tolist()):
            print(a, b)


main()
