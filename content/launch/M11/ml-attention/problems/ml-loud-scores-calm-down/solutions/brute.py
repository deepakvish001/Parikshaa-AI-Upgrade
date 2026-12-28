import sys
import math


def sharpness(scores):
    top = max(scores)
    raised = [math.exp(s - top) for s in scores]
    total = math.fsum(raised)
    entropy = 0.0
    for r in raised:
        w = r / total
        if w > 0:
            entropy += w * math.log(1 / w if w > 1e-300 else 1e300) / math.log(2)
    return [1.0 / total, entropy]


def calm_report(Q, K):
    out = []
    for q in Q:
        plain = [sum(a * b for a, b in zip(q, k)) for k in K]
        calm = [s / math.sqrt(len(q)) for s in plain]
        out.append(sharpness(plain) + sharpness(calm))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(x) for x in data[at:at + cols]])
            at += cols
        return out

    for _ in range(int(data[0])):
        m, n, d = [int(x) for x in data[at:at + 3]]
        at += 3
        Q = table(m, d)
        K = table(n, d)
        for row in calm_report(Q, K):
            print(" ".join("%.6f" % x for x in row))


main()
