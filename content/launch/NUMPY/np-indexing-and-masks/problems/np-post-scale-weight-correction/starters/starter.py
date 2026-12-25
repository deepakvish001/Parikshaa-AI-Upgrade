import sys
import numpy as np


def correct(w, lo, hi, step):
    # TODO: change w in place and return the count
    return 0


def main():
    data = sys.stdin.read().split()
    pos = 1
    out = []
    for _ in range(int(data[0])):
        n, lo, hi, step = map(int, data[pos:pos + 4])
        w = np.array(data[pos + 4:pos + 4 + n], dtype=np.int64)
        pos += 4 + n
        changed = correct(w, lo, hi, step)
        out.append(" ".join(map(str, [int(changed)] + w.tolist())))
    print("\n".join(out))


main()
