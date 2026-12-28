import sys
import numpy as np


def check_wins(score, ran, df, tval, claims):
    return np.zeros((len(score), 3)), np.zeros((len(claims), 4))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, s, r, c = (int(v) for v in data[at:at + 4])
        at += 4
        df = np.array(data[at:at + r], dtype=np.int64)
        tval = np.array(data[at + r:at + 2 * r], dtype=np.float64)
        at += 2 * r
        words = data[at:at + m * s]
        at += m * s
        ran = np.array([w != "x" for w in words]).reshape(m, s)
        score = np.array([0 if w == "x" else int(w) for w in words], dtype=np.int64).reshape(m, s)
        claims = np.array(data[at:at + 2 * c], dtype=np.int64).reshape(c, 2)
        at += 2 * c
        methods, wins = check_wins(score, ran, df, tval, claims)
        for row in methods:
            print("%.6f %.6f %.6f" % tuple(row))
        for row in wins:
            print("%d %.6f %.6f %d" % tuple(row))


main()
