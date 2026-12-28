import sys
import numpy as np


def one_table(moves, points):
    M = np.eye(2)
    for move in moves:
        if move[0] == "turn":
            a = np.radians(move[1])
            step = np.array([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]])
        elif move[0] == "stretch":
            step = np.array([[move[1], 0.0], [0.0, move[2]]])
        else:
            step = np.array([[1.0, move[1]], [0.0, 1.0]])
        M = step @ M
    return M, points @ M.T


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        s, n = map(int, rows[at].split())
        at += 1
        moves = []
        for _ in range(s):
            w = rows[at].split()
            moves.append((w[0],) + tuple(float(v) for v in w[1:]))
            at += 1
        points = np.array(" ".join(rows[at:at + n]).split(), dtype=np.float64).reshape(n, 2)
        at += n
        old_moves, old_points = list(moves), points.copy()
        M, moved = one_table(moves, points)
        if moves != old_moves or not np.array_equal(points, old_points):
            print("the inputs were changed")
        print("%.6f %.6f %.6f %.6f" % (M[0, 0], M[0, 1], M[1, 0], M[1, 1]))
        print("\n".join("%.6f %.6f" % (x, y) for x, y in moved.tolist()))


main()
