import sys
import numpy as np


def build_world(rows, slip, step, home, drain):
    cells = [(r, c) for r in range(len(rows)) for c in range(len(rows[0])) if rows[r][c] != "#"]
    number = {cell: i for i, cell in enumerate(cells)}
    P = np.zeros((len(cells), 4, len(cells)))
    R = np.zeros((len(cells), 4))
    extra = {".": 0, "H": home, "D": drain}
    turns = [(-1, 0), (0, 1), (1, 0), (0, -1)]
    for s, (r, c) in enumerate(cells):
        if rows[r][c] != ".":
            P[s, :, s] = 1.0
            continue
        for a in range(4):
            for way, chance in ((a, 1 - slip), ((a + 1) % 4, slip / 2), ((a - 1) % 4, slip / 2)):
                there = (r + turns[way][0], c + turns[way][1])
                if there[0] < 0 or there[1] < 0:
                    there = (there[0] % len(rows), there[1] % len(rows[0]))
                e = number.get(there, s)
                P[s, a, e] += chance
                R[s, a] += chance * (step + extra[rows[cells[e][0]][cells[e][1]]])
    return P, R


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        h, w, slip = int(data[at]), int(data[at + 1]), float(data[at + 2])
        step, home, drain, q = (int(x) for x in data[at + 3:at + 7])
        at += 7
        rows = data[at:at + h]
        at += h
        state = {}
        for r in range(h):
            for c in range(w):
                if rows[r][c] != "#":
                    state[(r, c)] = len(state)
        P, R = build_world(rows, slip, step, home, drain)
        print(len(P))
        for _ in range(q):
            r, c, a = int(data[at]), int(data[at + 1]), int(data[at + 2])
            at += 3
            s = state[(r, c)]
            out = [R[s, a]]
            for cell in ((r - 1, c), (r, c + 1), (r + 1, c), (r, c - 1), (r, c)):
                out.append(P[s, a, state[cell]] if cell in state else 0.0)
            print(" ".join("%.6f" % x for x in out))


main()
