import sys
import math


def log_chances(h, W):
    z = [math.fsum(h[a] * W[a][v] for a in range(len(h))) for v in range(len(W[0]))]
    top = max(z)
    total = math.log(math.fsum(math.exp(x - top) for x in z))
    return [x - top - total for x in z]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K, d, V, N = (int(x) for x in data[at:at + 4])
        c, beta = float(data[at + 4]), float(data[at + 5])
        at += 6
        marks = [(data[at + 2 * i], float(data[at + 2 * i + 1])) for i in range(N)]
        at += 2 * N
        words = []
        for _ in range(K):
            words.append((int(data[at]), int(data[at + 1]), [float(x) for x in data[at + 2:at + 2 + d]]))
            at += 2 + d
        layers = []
        for _ in range(3):
            layers.append([[float(x) for x in data[at + a * V:at + (a + 1) * V]] for a in range(d)])
            at += d * V
        good = []
        for g, r in marks:
            same = [x for q, x in marks if q == g]
            if min(same) == max(same):
                good.append(0.0)
            else:
                m = math.fsum(same) / len(same)
                good.append((r - m) / math.sqrt(math.fsum((x - m) ** 2 for x in same) / len(same)))
        length = [0] * N
        for i, _, _ in words:
            length[i] += 1
        loss, grad = 0.0, [[0.0] * V for _ in range(d)]
        for i, w, h in words:
            now, old, ref = (log_chances(h, W) for W in layers)
            share = 1.0 / length[i] / N
            r, A = math.exp(now[w] - old[w]), good[i]
            held = min(max(r, 1 - c), 1 + c)
            leash = math.fsum(math.exp(a) * (a - b) for a, b in zip(now, ref))
            loss += share * (beta * leash - min(r * A, held * A))
            for v in range(V):
                p = math.exp(now[v])
                slope = beta * p * (now[v] - ref[v] - leash)
                if r * A <= held * A:
                    slope -= A * r * ((1.0 if v == w else 0.0) - p)
                for a in range(d):
                    grad[a][v] += share * slope * h[a]
        print("%.6f" % (round(loss, 6) + 0.0))
        print(" ".join("%.6f" % (round(x, 6) + 0.0) for row in grad for x in row))


main()
