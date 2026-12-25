import sys
import numpy as np


def walk_back(belt, l, r, k):
    return belt[r - 1:l - 1:-k] if l < r else belt[l - 1:r]


def main():
    data = sys.stdin.read().split()
    pos = 1
    out = []
    for _ in range(int(data[0])):
        n, l, r, k = map(int, data[pos:pos + 4])
        belt = np.array(data[pos + 4:pos + 4 + n], dtype=np.int64)
        pos += 4 + n
        before = belt.copy()
        view = walk_back(belt, l, r, k)
        if not np.array_equal(belt, before):
            out.append("changed")
        elif view.size and not np.shares_memory(view, belt):
            out.append("copy")
        else:
            out.append(" ".join(map(str, [len(view)] + view.tolist())))
            view += 1000
            out.append(" ".join(map(str, belt.tolist())))
    print("\n".join(out))


main()
