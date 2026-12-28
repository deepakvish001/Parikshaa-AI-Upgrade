import sys
import math
import random


def forward(p, x, H):
    h = [math.tanh(x[0] * p[4 * j] + x[1] * p[4 * j + 1] + p[4 * j + 2]) for j in range(H)]
    return h, sum(h[j] * p[4 * j + 3] for j in range(H)) + p[4 * H]


def learn(train, valid, new, H=10):
    dice = random.Random(5)
    for c in range(2):
        mid = sum(r[c] for r in train) / len(train)
        wide = (sum((r[c] - mid) ** 2 for r in train) / len(train)) ** 0.5 or 1.0
        for r in train + valid + new:
            r[c] = (r[c] - mid) / wide
    p = [dice.gauss(0, 1) * (0.3 if i % 4 == 3 else 1) for i in range(4 * H)] + [0.0]
    speed = [0.0] * len(p)
    best, kept, bad = None, p[:], 0
    for _ in range(220):
        dice.shuffle(train)
        for a in range(0, len(train), 16):
            batch = train[a:a + 16]
            g = [0.0] * len(p)
            for x in batch:
                h, s = forward(p, x, H)
                miss = (1 / (1 + math.exp(-max(-500, min(500, s)))) - x[2]) / len(batch)
                g[4 * H] += miss
                for j in range(H):
                    back = miss * p[4 * j + 3] * (1 - h[j] * h[j])
                    g[4 * j] += back * x[0]
                    g[4 * j + 1] += back * x[1]
                    g[4 * j + 2] += back
                    g[4 * j + 3] += miss * h[j]
            for i in range(len(p)):
                speed[i] = 0.9 * speed[i] + g[i]
                p[i] -= 0.1 * speed[i]
        loss = 0.0
        for x in valid:
            s = forward(p, x, H)[1]
            loss += max(s, 0) - s * x[2] + math.log1p(math.exp(-abs(s)))
        if best is None or loss < best - 0.001 * len(valid):
            best, kept, bad = loss, p[:], 0
        else:
            bad += 1
            if bad == 40:
                break
    return [int(forward(kept, x, H)[1] > 0) for x in new]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, v, m = [int(x) for x in data[at + 1:at + 4]]
        at += 4
        parts = []
        for count, wide in ((n, 3), (v, 3), (m, 2)):
            parts.append([[float(x) for x in data[at + i * wide:at + (i + 1) * wide]] for i in range(count)])
            at += count * wide
        print(*learn(*parts))


main()
