import sys


def track_parcels(h, w, wall, events):
    # wall[i] is row i + 1. An event is (1, i, s) or (2, l, r, c). Return a list of (row, column).
    size = 1
    while size < h:
        size *= 2
    out = [list(range(w)) for _ in range(2 * size)]
    jam = [[0] * w for _ in range(2 * size)]

    def set_row(i, s):
        node = size + i
        for c in range(w):
            box = s[c]
            to = c
            if box == "L":
                to = c - 1 if c > 0 else min(1, w - 1)
            elif box == "R":
                to = c + 1 if c < w - 1 else max(w - 2, 0)
            out[node][c] = to
            jam[node][c] = i + 1 if box == "X" else 0

    def pull(node):
        a, b = 2 * node, 2 * node + 1
        for c in range(w):
            if jam[a][c]:
                out[node][c], jam[node][c] = out[a][c], jam[a][c]
            else:
                mid = out[a][c]
                out[node][c], jam[node][c] = out[b][mid], jam[b][mid]

    for i in range(h):
        set_row(i, wall[i])
    for node in range(size - 1, 0, -1):
        pull(node)
    reports = []
    for event in events:
        if event[0] == 1:
            i = event[1] - 1
            set_row(i, event[2])  # viz: change
            node = (size + i) // 2
            while node:
                pull(node)
                node //= 2
            continue
        lo, hi = size + event[1] - 1, size + event[2]
        first, last = [], []
        while lo < hi:
            if lo & 1:
                first.append(lo)
                lo += 1
            if hi & 1:
                hi -= 1
                last.append(hi)
            lo //= 2
            hi //= 2
        c, stuck = event[3] - 1, 0
        for node in first + last[::-1]:
            stuck = jam[node][c]
            c = out[node][c]  # viz: hop
            if stuck:
                break
        reports.append((stuck, c + 1))
    return reports


def main():
    data = sys.stdin.read().split()
    h, w, q = int(data[0]), int(data[1]), int(data[2])
    wall = data[3:3 + h]
    at = 3 + h
    events = []
    for _ in range(q):
        if data[at] == "1":
            events.append((1, int(data[at + 1]), data[at + 2]))
            at += 3
        else:
            events.append((2, int(data[at + 1]), int(data[at + 2]), int(data[at + 3])))
            at += 4
    for row, column in track_parcels(h, w, wall, events):
        print(row, column)


main()
