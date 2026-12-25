import sys
import numpy as np


def relay_pair(first, second, mark):
    table = np.add.outer(first, second)
    table[np.tril_indices(len(first))] = 10 ** 9
    i, j = divmod(int(np.argmin(table)), len(first))
    good = int(np.count_nonzero(table <= mark))
    return int(table[i, j]), i, j, good


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    t = int(data[0])
    p = 1
    out = []
    for _ in range(t):
        n, mark = int(data[p]), int(data[p + 1])
        p += 2
        first = data[p:p + n].copy()
        p += n
        second = data[p:p + n].copy()
        p += n
        keep = (first.copy(), second.copy())
        answer = relay_pair(first, second, mark)
        if not (np.array_equal(first, keep[0]) and np.array_equal(second, keep[1])):
            out.append("an input was changed")
        out.append(" ".join(str(int(v)) for v in answer))
    print("\n".join(out))


main()
