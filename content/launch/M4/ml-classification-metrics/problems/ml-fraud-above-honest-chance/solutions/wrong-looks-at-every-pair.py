import sys
import numpy as np


def rank_quality(scores, fraud):
    bad = scores[fraud == 1].tolist()
    good = scores[fraud == 0].tolist()
    if not bad or not good:
        return 0.5, 0.0
    points = 0.0
    for a in bad:
        for b in good:
            if a > b:
                points += 1
            elif a == b:
                points += 0.5
    best = 0.0
    for x in sorted(set(bad)):
        caught = sum(1 for s in bad if s >= x) / len(bad)
        false = sum(1 for s in good if s >= x) / len(good)
        best = max(best, caught - false)
    return points / (len(bad) * len(good)), best


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        scores = np.array(data[at:at + n], dtype=np.float64)
        at += n
        fraud = np.array(data[at:at + n], dtype=np.int64)
        at += n
        print("%.6f %.6f" % rank_quality(scores, fraud))


main()
