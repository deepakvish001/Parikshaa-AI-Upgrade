import sys
import numpy as np


def compare_groups(made, true):
    n = len(made)
    rows, r = np.unique(made, return_inverse=True)
    cols, c = np.unique(true, return_inverse=True)
    table = np.bincount(r * len(cols) + c, minlength=len(rows) * len(cols)).reshape(len(rows), len(cols))
    a, b = table.sum(axis=1), table.sum(axis=0)

    def pairs(x):
        return int((x * (x - 1) // 2).sum())

    total = n * (n - 1) // 2
    agree = total + 2 * pairs(table) - pairs(a) - pairs(b)
    rand = agree / total if total else 1.0
    purity = table.max(axis=1).sum() / n
    i, j = np.nonzero(table)
    cell = table[i, j]
    info = (cell / n * np.log(n * cell / (a[i] * b[j]))).sum()
    spread = 2 * np.sqrt((a / n * np.log(a / n)).sum() * (b / n * np.log(b / n)).sum()) + 1e-300
    nmi = 2 * info / spread if len(rows) * len(cols) > 1 else 1.0
    return rand, purity, nmi


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        made = data[at + 1:at + 1 + n]
        true = data[at + 1 + n:at + 1 + 2 * n]
        at += 1 + 2 * n
        rand, purity, nmi = compare_groups(made, true)
        print("%.9f %.9f %.9f" % (rand, purity, nmi))


main()
