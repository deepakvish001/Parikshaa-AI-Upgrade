import sys
import math


def cut(nums, rows, cols):
    return [[next(nums) for _ in range(cols)] for _ in range(rows)]


def through(row, M, add):
    return [add[j] + math.fsum(x * M[i][j] for i, x in enumerate(row)) for j in range(len(add))]


def clean(row, gain, shift):
    mean = math.fsum(row) / len(row)
    var = math.fsum((x - mean) ** 2 for x in row) / len(row)
    return [g * (x - mean) / math.sqrt(var + 1e-5) + s for x, g, s in zip(row, gain, shift)]


def bend(a):
    return 0.5 * a * (1 + math.tanh(math.sqrt(2 / math.pi) * (a + 0.044715 * a * a * a)))


def shares(scores):
    top = max(scores)
    w = [math.exp(s - top) for s in scores]
    mass = math.fsum(w)
    return [x / mass for x in w]


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        V, C, d, heads, L, q = (int(next(data)) for _ in range(6))
        nums = (float(next(data)) for _ in iter(int, 1))
        E, P = cut(nums, V, d), cut(nums, C, d)
        blocks = []
        for _ in range(L):
            shapes = [(1, d), (1, d), (d, 3 * d), (1, 3 * d), (d, d), (1, d), (1, d), (1, d), (d, 4 * d), (1, 4 * d), (4 * d, d), (1, d)]
            blocks.append([cut(nums, r, c) for r, c in shapes])
        g, b = cut(nums, 1, d)[0], cut(nums, 1, d)[0]
        size = d // heads
        for _ in range(q):
            n, k = int(next(data)), int(next(data))
            text = [int(next(data)) for _ in range(n)][-C:]
            x = [[a + p for a, p in zip(E[w], P[i])] for i, w in enumerate(text)]
            for g1, b1, Wa, ba, Wo, bo, g2, b2, F1, c1, F2, c2 in blocks:
                mix = [through(clean(r, g1[0], b1[0]), Wa, ba[0]) for r in x]
                fresh = []
                for i in range(len(x)):
                    joined = []
                    for h in range(heads):
                        part = range(h * size, h * size + size)
                        w = shares([sum(mix[i][c] * mix[j][d + c] for c in part) / math.sqrt(size) for j in range(i + 1)])
                        joined += [sum(w[j] * mix[j][2 * d + c] for j in range(i + 1)) for c in part]
                    fresh.append([a + z for a, z in zip(x[i], through(joined, Wo, bo[0]))])
                x = []
                for r in fresh:
                    wide = [bend(a) for a in through(clean(r, g2[0], b2[0]), F1, c1[0])]
                    x.append([a + z for a, z in zip(r, through(wide, F2, c2[0]))])
            last = clean(x[-1], g, b)
            logits = [sum(a * z for a, z in zip(last, row)) for row in E]
            p = shares(logits)
            order = sorted(range(V), key=lambda v: (-logits[v], v))[:k]
            print(" ".join("%.6f" % s for s in logits))
            print(" ".join("%d %.6f" % (v, p[v]) for v in order))


main()
