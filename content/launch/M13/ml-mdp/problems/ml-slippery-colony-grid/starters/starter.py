import sys
import numpy as np


def build_world(rows, slip, step, home, drain):
    pass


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
