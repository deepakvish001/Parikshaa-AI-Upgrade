import sys
import math


def openness(scores, legal, beta):
    total, turns, pulls = 0.0, 0, []
    for z, ok in zip(scores, legal):
        free = [j for j in range(len(z)) if ok[j]]
        pull = [0.0] * len(z)
        if free:
            turns += 1
            top = max(z[j] for j in free)
            base = math.log(sum(math.exp(z[j] - top) for j in free))
            logp = {j: z[j] - top - base for j in free}
            p = {j: math.exp(logp[j]) for j in free}
            total -= sum(p[j] * logp[j] for j in free)
            for c in free:
                # d p_j / d z_c = p_j * ((j == c) - p_c), and dH = -sum (log p_j + 1) dp_j
                pull[c] = -beta * sum((logp[j] + 1) * p[j] * ((1 if j == c else 0) - p[c]) for j in free)
        pulls.append(pull)
    return (total / turns if turns else 0.0), pulls


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, beta = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        scores = [[float(x) for x in data[at + i * k:at + i * k + k]] for i in range(n)]
        at += n * k
        legal = [[int(x) for x in data[at + i * k:at + i * k + k]] for i in range(n)]
        at += n * k
        mean, pulls = openness(scores, legal, beta)
        print("%.8f" % mean)
        for row in pulls:
            print(" ".join("%.8f" % x for x in row))


main()
