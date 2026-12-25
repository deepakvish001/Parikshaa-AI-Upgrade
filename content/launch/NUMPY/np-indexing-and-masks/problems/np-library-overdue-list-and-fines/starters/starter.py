import sys
import numpy as np


def overdue(days, limit, rate):
    # TODO: return (books, fines)
    return days[:0], days[:0]


def main():
    data = sys.stdin.read().split()
    pos = 1
    out = []
    for _ in range(int(data[0])):
        n, limit, rate = map(int, data[pos:pos + 3])
        days = np.array(data[pos + 3:pos + 3 + n], dtype=np.int64)
        pos += 3 + n
        before = days.copy()
        books, fines = overdue(days, limit, rate)
        if not np.array_equal(days, before):
            out.append("changed")
            continue
        out.append(" ".join(map(str, [len(books)] + books.tolist())))
        out.append(" ".join(map(str, fines.tolist())))
    print("\n".join(out))


main()
