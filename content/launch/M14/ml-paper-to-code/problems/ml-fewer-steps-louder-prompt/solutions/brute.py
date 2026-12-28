import sys
import math


def guess(x, a, pictures):
    far = [sum((p - math.sqrt(a) * v) ** 2 for p, v in zip(x, pic)) / (2 * (1 - a)) for pic in pictures]
    low = min(far)
    weight = [math.exp(low - f) for f in far]
    total = sum(weight)
    out = []
    for i, p in enumerate(x):
        mean = sum(g * pic[i] for g, pic in zip(weight, pictures)) / total
        out.append((p - math.sqrt(a) * mean) / math.sqrt(1 - a))
    return out


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        head = rows[at].split()
        B, D, N, S = [int(v) for v in head[:4]]
        w, eta, q = [float(v) for v in head[4:]]
        level = [float(v) for v in rows[at + 1].split()] + [1.0]
        want = [int(v) for v in rows[at + 2].split()]
        at += 3
        kinds, bank = [], []
        for i in range(N):
            row = rows[at + i].split()
            kinds.append(int(row[0]))
            bank.append([float(v) for v in row[1:]])
        at += N
        first = [[float(v) for v in rows[at + b].split()] for b in range(B)]
        at += B
        noise = [[float(v) for v in rows[at + i].split()] for i in range((S - 1) * B)]
        at += (S - 1) * B
        taus = [[0.0] * B for _ in range(S)]
        for b in range(B):
            x = first[b]
            mine = [pic for k, pic in zip(kinds, bank) if k == want[b]]
            for s in range(S):
                a, after = level[s], level[s + 1]
                e_c, e_f = guess(x, a, mine), guess(x, a, bank)
                e = [f + w * (c - f) for c, f in zip(e_c, e_f)]
                clean = [(p - math.sqrt(1 - a) * n) / math.sqrt(a) for p, n in zip(x, e)]
                size = sorted(abs(v) for v in clean)
                place = q * (D - 1)
                low = min(int(place), D - 1)
                high = min(low + 1, D - 1)
                tau = max(1.0, size[low] + (place - low) * (size[high] - size[low]))
                taus[s][b] = tau
                clean = [max(-tau, min(tau, v)) / tau for v in clean]
                if s == S - 1:
                    x = clean
                    break
                e = [(p - math.sqrt(a) * v) / math.sqrt(1 - a) for p, v in zip(x, clean)]
                sigma = eta * math.sqrt((1 - after) / (1 - a)) * math.sqrt(1 - a / after)
                z = noise[s * B + b]
                x = [math.sqrt(after) * v + math.sqrt(1 - after - sigma ** 2) * n + sigma * f for v, n, f in zip(clean, e, z)]
            first[b] = x
        for row in taus + first:
            print(" ".join("%.8f" % v for v in row))


main()
