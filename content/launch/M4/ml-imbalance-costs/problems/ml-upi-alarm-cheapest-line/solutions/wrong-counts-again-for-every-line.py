import sys
import numpy as np


def cheapest_line(scores, fraud, miss, noise):
    scores, fraud = scores.tolist(), fraud.tolist()
    best, best_cost = 2.0, miss * sum(fraud)
    for line in sorted(set(scores), reverse=True):
        cost = 0
        for s, f in zip(scores, fraud):
            if f == 1:
                if s < line:
                    cost += miss
            elif s >= line:
                cost += noise
        if cost < best_cost:
            best, best_cost = line, cost
    return best, best_cost


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, miss, noise = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        scores = np.array(data[at:at + n], dtype=np.float64)
        at += n
        fraud = np.array(data[at:at + n], dtype=np.int64)
        at += n
        line, cost = cheapest_line(scores, fraud, miss, noise)
        print("%.6f %.6f" % (line, cost))


main()
