import sys
import numpy as np


def hopeful_visits(marks, c):
    k, rounds = marks.shape
    total = np.zeros(k)
    count = np.zeros(k, dtype=np.int64)
    picks = np.zeros(rounds, dtype=np.int64)
    for t in range(1, rounds + 1):
        if t <= k:
            a = t - 1
        else:
            score = total / count + c * np.sqrt(np.log(t) / count)
            a = int(np.flatnonzero(score >= score.max() - 1e-9)[-1])
        total[a] += marks[a, count[a]]
        count[a] += 1
        picks[t - 1] = a
    regret = int(marks.sum(axis=1).max()) - int(total.sum())
    return picks, regret


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, rounds, c = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        marks = np.array(data[at:at + k * rounds], dtype=np.int64).reshape(k, rounds)
        at += k * rounds
        picks, regret = hopeful_visits(marks, c)
        print(" ".join(str(int(p) + 1) for p in picks))
        print("%d" % regret)


main()
