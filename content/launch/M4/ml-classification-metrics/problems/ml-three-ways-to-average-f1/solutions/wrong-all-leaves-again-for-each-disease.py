import sys
import numpy as np


def three_f1_averages(truth, guess, k):
    rows = list(zip(truth.tolist(), guess.tolist()))
    scores = []
    all_hits = 0
    weighted = 0.0
    for c in range(k):
        t = g = h = 0
        for a, b in rows:
            if a == c:
                t += 1
                if b == c:
                    h += 1
            if b == c:
                g += 1
        if t + g == 0:
            continue
        f = 2 * h / (t + g)
        scores.append(f)
        weighted += t * f
        all_hits += h
    return sum(scores) / len(scores), all_hits / len(rows), weighted / len(rows)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        truth = np.array(data[at:at + n], dtype=np.int64)
        at += n
        guess = np.array(data[at:at + n], dtype=np.int64)
        at += n
        print("%.6f %.6f %.6f" % tuple(three_f1_averages(truth, guess, k)))


main()
