import sys
import math


def walk(moves, x, y):
    for move in moves:
        if move[0] == "turn":
            a = move[1] * math.pi / 180
            x, y = x * math.cos(a) - y * math.sin(a), x * math.sin(a) + y * math.cos(a)
        elif move[0] == "stretch":
            x, y = x * move[1], y * move[2]
        else:
            x = x + move[1] * y
    return x, y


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
        a, c = walk(moves, 1.0, 0.0)
        b, d = walk(moves, 0.0, 1.0)
        print("%.6f %.6f %.6f %.6f" % (a, b, c, d))
        for _ in range(n):
            x, y = map(float, rows[at].split())
            at += 1
            print("%.6f %.6f" % walk(moves, x, y))


main()
