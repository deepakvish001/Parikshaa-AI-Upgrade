import sys


def switch_rows(old_modes, modes, order, sizes):
    known = []
    for word in old_modes:
        if word not in known:
            known.append(word)
    known.sort()
    table = []
    for mode, size in zip(modes, sizes):
        row = []
        for word in known:
            row.append(1 if word == mode else 0)
        place = -1
        for i in range(len(order)):
            if order[i] == size:
                place = i
        row.append(place)
        table.append(row)
    return table


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, r = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        parts = []
        for size in (m, n, r, n):
            parts.append(data[at:at + size])
            at += size
        for row in switch_rows(*parts):
            print(" ".join(str(v) for v in row))


main()
