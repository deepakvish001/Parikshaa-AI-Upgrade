import sys
import math


def one_seed(x, w1, b1, w2, b2):
    hidden = [math.tanh(b1[j] + sum(x[i] * w1[i][j] for i in range(len(x)))) for j in range(len(b1))]
    score = [b2[k] + sum(hidden[j] * w2[j][k] for j in range(len(b1))) for k in range(len(b2))]
    top = max(score)
    total = math.log(sum(math.exp(s - top) for s in score))
    return hidden, score, [s - top - total for s in score]


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1

    def take(count):
        nonlocal at
        got = [[float(v) for v in r] for r in rows[at:at + count]]
        at += count
        return got

    for _ in range(int(rows[0][0])):
        n, d, h, c, steps = (int(v) for v in rows[at][:5])
        rate, lam = float(rows[at][5]), float(rows[at][6])
        at += 1
        xs = take(n)
        y = [int(v) for v in take(1)[0]]
        w1, b1, w2, b2 = take(d), take(1)[0], take(h), take(1)[0]
        losses = []
        for step in range(steps + 1):
            g1 = [[lam * v for v in r] for r in w1]
            g2 = [[lam * v for v in r] for r in w2]
            c1, c2 = [0.0] * h, [0.0] * c
            loss = lam / 2 * sum(v * v for r in w1 + w2 for v in r)
            right = 0
            for x, kind in zip(xs, y):
                hidden, score, logs = one_seed(x, w1, b1, w2, b2)
                loss -= logs[kind] / n
                pick = min(k for k in range(c) if score[k] >= max(score) - 1e-7)
                right += pick == kind
                err = [(math.exp(logs[k]) - (k == kind)) / n for k in range(c)]
                for k in range(c):
                    c2[k] += err[k]
                    for j in range(h):
                        g2[j][k] += hidden[j] * err[k]
                for j in range(h):
                    back = sum(w2[j][k] * err[k] for k in range(c)) * (1 - hidden[j] ** 2)
                    c1[j] += back
                    for i in range(d):
                        g1[i][j] += x[i] * back
            losses.append(loss)
            if step < steps:
                w1 = [[a - rate * g for a, g in zip(r, s)] for r, s in zip(w1, g1)]
                w2 = [[a - rate * g for a, g in zip(r, s)] for r, s in zip(w2, g2)]
                b1 = [a - rate * g for a, g in zip(b1, c1)]
                b2 = [a - rate * g for a, g in zip(b2, c2)]
        print(" ".join("%.6f" % v for v in losses))
        print("%.6f" % (right / n))


main()
