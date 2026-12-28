import sys
import math


def one_row(x, Ws, bs, right):
    values, scores = [x], []
    for l in range(len(Ws)):
        a = values[-1]
        z = [bs[l][o] + sum(a[i] * Ws[l][i][o] for i in range(len(a))) for o in range(len(bs[l]))]
        scores.append(z)
        values.append([v if v > 0 else 0.0 for v in z])
    s = scores[-1]
    top = max(s)
    e = [math.exp(v - top) for v in s]
    whole = sum(e)
    push = [v / whole for v in e]
    push[right] -= 1
    gW, gb = [None] * len(Ws), [None] * len(Ws)
    for l in range(len(Ws) - 1, -1, -1):
        a = values[l]
        gW[l] = [[v * p for p in push] for v in a]
        gb[l] = push
        if l:
            push = [sum(Ws[l][i][o] * push[o] for o in range(len(push))) if scores[l - 1][i] > 0 else 0.0 for i in range(len(a))]
    return gW, gb


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(v) for v in data[at:at + cols]])
            at += cols
        return out

    for _ in range(int(data[0])):
        n, layers, limit = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        size = [int(v) for v in data[at:at + layers + 1]]
        at += layers + 1
        X = table(n, size[0])
        Ws, bs = [], []
        for l in range(layers):
            Ws.append(table(size[l], size[l + 1]))
            bs.append(table(1, size[l + 1])[0])
        y = [int(v) for v in data[at:at + n]]
        at += n
        sumW = [[[0.0] * len(row) for row in W] for W in Ws]
        sumb = [[0.0] * len(b) for b in bs]
        norms = []
        for x, right in zip(X, y):
            gW, gb = one_row(x, Ws, bs, right)
            norm = math.sqrt(sum(v * v for W in gW for row in W for v in row) + sum(v * v for b in gb for v in b))
            norms.append(norm)
            f = limit / norm if norm > limit else 1.0
            for l in range(layers):
                for i in range(size[l]):
                    for o in range(size[l + 1]):
                        sumW[l][i][o] += f * gW[l][i][o]
                for o in range(size[l + 1]):
                    sumb[l][o] += f * gb[l][o]
        rows = [norms]
        for l in range(layers):
            rows += sumW[l] + [sumb[l]]
        for row in rows:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
