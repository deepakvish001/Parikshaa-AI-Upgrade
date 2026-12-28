import sys
import cmath
import math


def place(L, u, c):
    u, c = u * math.pi / 180, c * math.pi / 180
    return [L * cmath.cos(u) * cmath.sin(c), L * cmath.cos(u) * cmath.cos(c), L * cmath.sin(u)]


def kite_moves(settings, changes):
    tables, moves, misses = [], [], []
    for s, d in zip(settings, changes):
        J = [[0.0] * 3 for _ in range(3)]
        for k in range(3):
            moved = [complex(v, 1e-20 if i == k else 0) for i, v in enumerate(s)]
            for i, p in enumerate(place(*moved)):
                J[i][k] = p.imag / 1e-20
        move = [sum(J[i][k] * d[k] for k in range(3)) for i in range(3)]
        old = place(*s)
        new = place(*[a + b for a, b in zip(s, d)])
        gap = [(old[i] + move[i] - new[i]).real for i in range(3)]
        tables.append(J)
        moves.append(move)
        misses.append(math.sqrt(sum(g * g for g in gap)))
    return tables, moves, misses


def show(row):
    return " ".join("%.6f" % (round(float(v), 6) + 0.0) for v in row)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        rows = [[float(v) for v in data[at + 6 * i:at + 6 * i + 6]] for i in range(n)]
        at += 6 * n
        for J, move, miss in zip(*kite_moves([r[:3] for r in rows], [r[3:] for r in rows])):
            print(show(v for row in J for v in row))
            print(show(move + [miss]))


main()
