import sys
import numpy as np


def learn_habits(start, trans, emit, songs, rounds):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, M, k, rounds = [int(x) for x in data[at:at + 4]]
        at += 4
        v = np.array(data[at:at + S * (1 + S + M)], dtype=np.float64)
        at += len(v)
        start = v[:S].copy()
        trans = v[S:S + S * S].reshape(S, S).copy()
        emit = v[S + S * S:].reshape(S, M).copy()
        songs = []
        for _ in range(k):
            n = int(data[at])
            songs.append(np.array(data[at + 1:at + 1 + n], dtype=np.int64))
            at += 1 + n
        history, start, trans, emit = learn_habits(start, trans, emit, songs, rounds)
        for row in [history, start] + list(trans) + list(emit):
            print(" ".join("%.6f" % x for x in row))


main()
