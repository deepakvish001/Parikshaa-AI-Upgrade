import sys
import math


def alike(a, b):
    la = math.sqrt(sum(p * p for p in a))
    lb = math.sqrt(sum(p * p for p in b))
    if la == 0 or lb == 0:
        return 0.0
    return max(0.0, sum(p * q for p, q in zip(a, b)) / (la * lb))


def side(mine, other, vectors, weight):
    top = low = plain = 0.0
    for u in mine:
        best = max(alike(vectors[u], vectors[v]) for v in other)
        top += weight[u] * best
        low += weight[u]
        plain += best
    if low == 0:
        return plain / len(mine)
    return top / low


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        big, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        vectors = []
        for _ in range(big):
            vectors.append([float(x) for x in data[at:at + d]])
            at += d
        texts = []
        for _ in range(2 * m):
            size = int(data[at])
            texts.append([int(x) for x in data[at + 1:at + 1 + size]])
            at += 1 + size
        human = [float(x) for x in data[at:at + m]]
        at += m
        weight = []
        for w in range(big):
            weight.append(math.log((m + 1) / (sum(1 for x in texts[0::2] if w in x) + 1)))
        f = []
        for i in range(m):
            x, y = texts[2 * i], texts[2 * i + 1]
            if not y:
                f.append(0.0)
                continue
            r, p = side(x, y, vectors, weight), side(y, x, vectors, weight)
            f.append(2 * p * r / (p + r) if p + r > 0 else 0.0)
        rho = 0.0
        if max(f) - min(f) >= 1e-9 and max(human) > min(human):
            a, b = sum(f) / m, sum(human) / m
            over = sum((u - a) * (v - b) for u, v in zip(f, human))
            rho = over / math.sqrt(sum((u - a) ** 2 for u in f)) / math.sqrt(sum((v - b) ** 2 for v in human))
        print(" ".join("%.6f" % v for v in f + [rho]))


main()
