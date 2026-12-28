import sys
import numpy as np


def split_rows(rows, order, percent):
    n = len(rows)
    size = (n * percent + 50) // 100
    size = min(max(size, 1), n - 1)
    mixed = np.empty_like(rows)
    mixed[order] = rows
    return mixed[:n - size], mixed[n - size:]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, percent = (int(x) for x in data[at:at + 3])
        at += 3
        rows = data[at:at + n * d].reshape(n, d)
        at += n * d
        order = data[at:at + n]
        at += n
        train, test = split_rows(rows, order, percent)
        out.append("%d %d" % (len(train), len(test)))
        for pile in (train, test):
            out.extend(" ".join(map(str, row)) for row in pile.tolist())
    print("\n".join(out))


main()
