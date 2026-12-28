import sys
import math
import random


def learn(train, valid, new, H=12):
    dice = random.Random(5)
    D = len(new[0])
    for c in range(D):
        mid = sum(r[c] for r in train) / len(train)
        wide = (sum((r[c] - mid) ** 2 for r in train) / len(train)) ** 0.5 or 1.0
        for r in train + valid + new:
            r[c] = (r[c] - mid) / wide
    # one row of weights for each hidden unit: D for the numbers, then its constant and its voice in the answer
    p = [[dice.gauss(0, 0.5) for _ in range(D + 1)] + [dice.gauss(0, 0.3)] for _ in range(H)]
    speed = [[0.0] * (D + 2) for _ in range(H)]
    last, last_speed = 0.0, 0.0

    def score(x):
        s = last
        for q in p:
            z = q[D]
            for a, b in zip(q, x):
                z += a * b
            s += math.tanh(z) * q[D + 1]
        return s

    inputs = [(x[:D] + [1.0], x[D]) for x in train]
    asked = [(x[:D], x[D]) for x in valid]
    best, kept, bad = None, None, 0
    for _ in range(100):
        dice.shuffle(inputs)
        for a in range(0, len(inputs), 16):
            batch = inputs[a:a + 16]
            g = [[0.0] * (D + 2) for _ in range(H)]
            g_last = 0.0
            for x, label in batch:
                h = [math.tanh(sum(map(float.__mul__, q, x))) for q in p]
                s = last
                for q, e in zip(p, h):
                    s += q[D + 1] * e
                miss = (1 / (1 + math.exp(-max(-500, min(500, s)))) - label) / len(batch)
                g_last += miss
                for j, e in enumerate(h):
                    back = miss * p[j][D + 1] * (1 - e * e)
                    g[j] = [k + back * b for k, b in zip(g[j], x)] + [g[j][D + 1] + miss * e]
            for j in range(H):
                speed[j] = [0.9 * k + b for k, b in zip(speed[j], g[j])]
                p[j] = [k - 0.1 * b for k, b in zip(p[j], speed[j])]
            last_speed = 0.9 * last_speed + g_last
            last -= 0.1 * last_speed
        loss = 0.0
        for x, label in asked:
            s = score(x)
            loss += max(s, 0) - s * label + math.log1p(math.exp(-abs(s)))
        if best is None or loss < best - 0.001 * len(valid):
            best, kept, bad = loss, ([q[:] for q in p], last), 0
        else:
            bad += 1
            if bad == 12:
                break
    p, last = kept
    return [int(score(x) > 0) for x in new]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, v, m = [int(x) for x in data[at + 1:at + 4]]
        at += 4
        parts = []
        for count, wide in ((n, 11), (v, 11), (m, 10)):
            parts.append([[float(x) for x in data[at + i * wide:at + (i + 1) * wide]] for i in range(count)])
            at += count * wide
        print(*learn(*parts))


main()
