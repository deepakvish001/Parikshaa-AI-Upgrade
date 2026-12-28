import sys
import math


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, d, m, L, N = [int(next(data)) for _ in range(5)]
        base, alpha, beta = [float(next(data)) for _ in range(3)]
        pos = [int(next(data)) for _ in range(n)]
        Q = [[float(next(data)) for _ in range(d)] for _ in range(n)]
        K = [[float(next(data)) for _ in range(d)] for _ in range(n)]
        V = [[float(next(data)) for _ in range(m)] for _ in range(n)]
        s = N / L if N > L else 1.0
        c = 1 + math.log(s) / 10
        speeds, waves = [], []
        for j in range(d // 2):
            wave = 2 * math.pi * base ** (2 * j / d)
            turns = L / wave
            if turns <= alpha:
                keep = 0.0
            elif turns >= beta:
                keep = 1.0
            else:
                keep = (turns - alpha) / (beta - alpha)
            old = 2 * math.pi / wave
            new = keep * old + (1 - keep) * old / s
            speeds.append(new)
            waves.append(2 * math.pi / new / wave)

        def ready(x, p):
            out = []
            for j in range(d // 2):
                co, si = math.cos(p * speeds[j]), math.sin(p * speeds[j])
                out.append(c * (x[2 * j] * co - x[2 * j + 1] * si))
                out.append(c * (x[2 * j] * si + x[2 * j + 1] * co))
            return out

        qs = [ready(x, p) for x, p in zip(Q, pos)]
        ks = [ready(x, p) for x, p in zip(K, pos)]
        total, rows = 0.0, []
        for i in range(n):
            score = [sum(a * b for a, b in zip(qs[i], ks[j])) / math.sqrt(d) for j in range(i + 1)]
            top = max(score)
            e = [math.exp(v - top) for v in score]
            w = [v / sum(e) for v in e]
            total -= sum(v * math.log(v) for v in w if v > 0)
            rows.append([sum(w[j] * V[j][f] for j in range(i + 1)) for f in range(m)])
        print(" ".join("%.8f" % v for v in waves))
        print("%.8f %.8f" % (c, total / n))
        for row in rows:
            print(" ".join("%.8f" % v for v in row))


main()
