import sys
import numpy as np


def check_answer(weights, notes, lines, cites, need):
    return [(0, None) for _ in lines], 0.0, 0.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1

    def take(size):
        nonlocal at
        at += size
        return data[at - size:at]

    for _ in range(int(data[0])):
        v, m, r, need = (int(x) for x in take(4))
        weights = take(v)
        notes = np.zeros((m, v), dtype=bool)
        for i in range(m):
            notes[i, take(int(take(1)[0]))] = True
        lines, cites = [], []
        for _ in range(r):
            lines.append(take(int(take(1)[0])))
            cites.append(take(int(take(1)[0])))
        result, precision, recall = check_answer(weights, notes, lines, cites, need)
        for ok, ids in result:
            if ids is None:
                print(ok, -1)
            else:
                print(ok, len(ids), *ids)
        print("%.6f %.6f" % (precision, recall))


main()
