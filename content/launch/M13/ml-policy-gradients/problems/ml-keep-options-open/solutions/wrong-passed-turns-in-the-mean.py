import sys
import numpy as np


def openness(scores, legal, beta):
    ok = legal == 1
    counts = ok.any(axis=1)
    pull = np.zeros(scores.shape)
    if not counts.any():
        return 0.0, pull
    allowed = ok[counts]
    z = np.where(allowed, scores[counts], -np.inf)
    z = z - z.max(axis=1, keepdims=True)
    logp = z - np.log(np.exp(z).sum(axis=1, keepdims=True))
    p = np.exp(logp)
    logp = np.where(allowed, logp, 0.0)
    entropy = -(p * logp).sum(axis=1, keepdims=True)
    pull[counts] = -beta * p * (logp + entropy)
    return float(entropy.sum()) / len(scores), pull


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, beta = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        scores = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        legal = np.array(data[at:at + n * k], dtype=np.int64).reshape(n, k)
        at += n * k
        mean, pulls = openness(scores, legal, beta)
        print("%.8f" % mean)
        for row in pulls:
            print(" ".join("%.8f" % (x + 0.0) for x in row))


main()
