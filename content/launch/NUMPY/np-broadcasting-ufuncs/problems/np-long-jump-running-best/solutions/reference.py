import sys
import numpy as np


def jump_board(jumps):
    board = np.maximum.accumulate(jumps, axis=1)
    grew = np.diff(board, axis=1, prepend=0) > 0
    improved = np.count_nonzero(grew, axis=1).astype(np.int64)
    return board, improved


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    t = int(data[0])
    p = 1
    out = []
    for _ in range(t):
        a, k = int(data[p]), int(data[p + 1])
        p += 2
        jumps = data[p:p + a * k].reshape(a, k).copy()
        p += a * k
        keep = jumps.copy()
        board, improved = jump_board(jumps)
        if not np.array_equal(jumps, keep):
            out.append("jumps was changed")
        for row in board.tolist():
            out.append(" ".join(map(str, row)))
        out.append(" ".join(map(str, improved.tolist())))
    print("\n".join(out))


main()
