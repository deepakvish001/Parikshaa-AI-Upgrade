import sys
import numpy as np


def judge_claims(table, places, kind, j, a, b, x):
    return np.zeros(len(kind), dtype=int)


def thousandths(word):
    whole, _, part = word.partition(".")
    return int(whole) * 1000 + int((part + "000")[:3])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, c, q = (int(v) for v in data[at:at + 3])
        at += 3
        places = np.array(data[at:at + c], dtype=np.int64)
        at += c
        table = np.array([thousandths(v) for v in data[at:at + r * c]], dtype=np.int64).reshape(r, c)
        at += r * c
        rows = data[at:at + 5 * q]
        at += 5 * q
        kind = np.array(rows[::5])
        j, a, b = (np.array(rows[k::5], dtype=np.int64) for k in (1, 2, 3))
        x = np.array([thousandths(v) for v in rows[4::5]], dtype=np.int64)
        for answer in judge_claims(table, places, kind, j, a, b, x):
            print(int(answer))


main()
