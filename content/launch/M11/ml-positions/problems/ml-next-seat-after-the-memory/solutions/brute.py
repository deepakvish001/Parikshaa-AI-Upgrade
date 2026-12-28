import sys
import math


def turn(x, p, base):
    d = len(x)
    out = []
    for j in range(d // 2):
        angle = p / base ** (2 * j / d)
        a, b = x[2 * j], x[2 * j + 1]
        out.append(a * math.cos(angle) - b * math.sin(angle))
        out.append(a * math.sin(angle) + b * math.cos(angle))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, T, d, m, base, c = [int(x) for x in data[at:at + 6]]
        at += 6 + c
        for _ in range(H):
            qs, ks, vs = [], [], []
            for p in range(T):
                row = [float(x) for x in data[at:at + 2 * d + m]]
                at += 2 * d + m
                qs.append(turn(row[:d], p, base))
                ks.append(turn(row[d:2 * d], p, base))
                vs.append(row[2 * d:])
            for i in range(T):
                scores = [sum(a * b for a, b in zip(qs[i], ks[j])) / math.sqrt(d) for j in range(i + 1)]
                top = max(scores)
                e = [math.exp(s - top) for s in scores]
                z = sum(e)
                print(" ".join("%.6f" % (sum(e[j] * vs[j][g] for j in range(i + 1)) / z) for g in range(m)))


main()
