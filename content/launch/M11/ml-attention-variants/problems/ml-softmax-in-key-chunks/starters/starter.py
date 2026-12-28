import sys
import numpy as np


def summary(Q, K, V):
    pass


def merge(a, b):
    pass


def finish(state):
    pass


def main():
    read = sys.stdin.readline

    def table(rows, cols):
        lines = [read().split() for _ in range(rows)]
        return np.array(lines, dtype=np.float64).reshape(rows, cols)

    def checked(state):
        if np.shape(state) != (m, e + 2):
            print("a state must have the shape (m, e + 2)")
            sys.exit()
        return state

    for _ in range(int(read())):
        m, d, e, p = (int(x) for x in read().split())
        Q = table(m, d)
        pile = []
        for i in range(p):
            c, joins = (int(x) for x in read().split())
            chunk = table(c, d + e)
            pile.append(checked(summary(Q, chunk[:, :d], chunk[:, d:])))
            if i == p - 1:
                joins = len(pile) - 1
            for _ in range(joins):
                b = pile.pop()
                a = pile.pop()
                pile.append(checked(merge(a, b)))
        out = finish(pile[0])
        print("\n".join(" ".join("%.6f" % x for x in row) for row in out))


main()
