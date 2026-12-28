import sys
import math


def mix_weights(P, times, start, rounds):
    w = list(start)
    scores = []
    for r in range(rounds + 1):
        credit = [0.0, 0.0, 0.0]
        total = 0
        logs = 0.0
        for row, n in zip(P, times):
            if max(row) == 0:
                continue
            m = w[0] * row[0] + w[1] * row[1] + w[2] * row[2]
            total += n
            logs += n * math.log(m)
            for j in range(3):
                credit[j] += n * (w[j] * row[j] / m)
        if total == 0:
            return w, [math.inf] * (rounds + 1)
        scores.append(math.exp(-logs / total))
        if r < rounds:
            w = [c / total for c in credit]
    return w, scores


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        M, rounds = int(data[at]), int(data[at + 1])
        start = [float(x) for x in data[at + 2:at + 5]]
        at += 5
        times, P = [], []
        for _ in range(M):
            times.append(int(data[at]))
            P.append([float(x) for x in data[at + 1:at + 4]])
            at += 4
        w, scores = mix_weights(P, times, start, rounds)
        print(" ".join("%.6f" % x for x in w))
        print(" ".join("%.6f" % x for x in scores))


main()
