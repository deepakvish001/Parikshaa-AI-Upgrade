import sys
from bisect import bisect_left, insort


def main():
    data = sys.stdin.read().split()
    m, q = int(data[0]), int(data[1])
    pos = 2
    listed = []
    for _ in range(m):
        listed.append((-int(data[pos + 1]), -int(data[pos + 2]), data[pos]))
        pos += 3
    print(" ".join(t[2] for t in sorted(listed)) if m else "none")
    table = []
    now = {}
    for _ in range(q):
        kind = data[pos]
        pos += 1
        if kind == "1":
            name, p, r = data[pos], int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            if name in now:
                del table[bisect_left(table, now[name])]
                old = now[name]
            else:
                old = (0, 0, name)
            now[name] = (old[0] - p, old[1] - r, name)
            insort(table, now[name])
            print(table[0][2])
        elif kind == "2":
            k = int(data[pos])
            pos += 1
            print(" ".join(t[2] for t in table[:k]) if table else "none")
        else:
            print(table[-1][2] if table else "none")


main()
