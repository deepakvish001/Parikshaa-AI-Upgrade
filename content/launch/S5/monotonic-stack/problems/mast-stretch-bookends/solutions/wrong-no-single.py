import sys


def bookend_stretches(h):
    # Counts only stretches with two different end masts (l < r) and forgets that a single mast
    # is a stretch whose two ends are the same mast.
    st_h, st_c = [], []
    total = 0
    for x in h:
        while st_h and st_h[-1] < x:
            st_h.pop()
            st_c.pop()
        if st_h and st_h[-1] == x:
            total += st_c[-1]
            st_c[-1] += 1
        else:
            st_h.append(x)
            st_c.append(1)
    return total


data = sys.stdin.buffer.read().split()
n = int(data[0])
print(bookend_stretches([int(v) for v in data[1:1 + n]]))
