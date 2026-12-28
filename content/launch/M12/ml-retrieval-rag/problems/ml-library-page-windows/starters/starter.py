import sys
import numpy as np


def cut_page(tokens, size, overlap):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, size, overlap = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        tokens = np.array(data[at:at + n], dtype=np.int64)
        at += n
        starts, table = cut_page(tokens, size, overlap)
        out.append(str(len(starts)))
        for start, row in zip(starts.tolist(), table.tolist()):
            out.append("%d %s" % (start, " ".join(map(str, row))))
    print("\n".join(out))


main()
