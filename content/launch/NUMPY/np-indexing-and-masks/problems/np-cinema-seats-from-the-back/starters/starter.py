import sys
import numpy as np


def back_seats(seats, k):
    # TODO: return a view of seats
    return seats[:0]


def main():
    data = sys.stdin.read().split()
    pos = 1
    out = []
    for _ in range(int(data[0])):
        n, k = int(data[pos]), int(data[pos + 1])
        seats = np.array(data[pos + 2:pos + 2 + n], dtype=np.int64)
        pos += 2 + n
        before = seats.copy()
        got = back_seats(seats, k)
        if not np.shares_memory(got, seats):
            out.append("copy")
        elif not np.array_equal(seats, before):
            out.append("changed")
        else:
            out.append(" ".join(map(str, [len(got)] + got.tolist())))
    print("\n".join(out))


main()
