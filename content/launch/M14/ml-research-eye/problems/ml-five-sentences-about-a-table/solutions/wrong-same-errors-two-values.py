import sys
import numpy as np


def judge_claims(table, places, kind, j, a, b, x):
    half = 500 // 10 ** places
    low = np.maximum(table - half, 0)
    high = np.minimum(table + half, 100000)

    def holds(mine, rival):
        A, B = mine[a, j], rival[b, j]
        order = np.argsort(-rival, axis=0, kind="stable")
        leader = order[0][j]
        other = np.where(leader == a, order[1][j], leader)
        cases = [kind == "points", kind == "better", kind == "cut", kind == "fewer", kind == "mean", kind == "wins"]
        results = [
            A - B >= x,
            100000 * (A - B) >= x * B,
            100000 * (A - B) >= x * (100000 - (low if rival is high else high)[b, j]),
            1000 * (100000 - B) >= x * (100000 - A),
            (mine[a] - rival[b]).sum(axis=1) >= x * table.shape[1],
            1000 * (mine[a] > rival[b]).sum(axis=1) >= x,
        ]
        return np.select(cases, results, A > rival[other, j])

    always = holds(low, high)
    ever = holds(high, low)
    return np.where(always, 1, np.where(ever, -1, 0))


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
