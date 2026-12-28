import sys


def share(row, legal):
    kept = [x if ok else 0.0 for x, ok in zip(row, legal)]
    total = sum(kept)
    if total == 0:
        return [1 / sum(legal) if ok else 0.0 for ok in legal]
    return [x / total for x in kept]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, A, eps = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        tau = [float(x) for x in data[at:at + B]]
        at += B
        tables = []
        for k in range(4):
            kind = float if k < 2 else int
            tables.append([[kind(x) for x in data[at + b * A:at + (b + 1) * A]] for b in range(B)])
            at += A * B
        prior, noise, legal, visits = tables
        first, second = [], []
        for b in range(B):
            p, d = share(prior[b], legal[b]), share(noise[b], legal[b])
            mixed = [(1 - eps) * x + eps * y for x, y in zip(p, d)]
            top = max(visits[b])
            if top == 0:
                chance = mixed
            else:
                if tau[b] == 0:
                    raw = [1.0 if v == top else 0.0 for v in visits[b]]
                else:
                    raw = [(v / top) ** (1 / tau[b]) for v in visits[b]]
                chance = [x / sum(raw) for x in raw]
            first.append(mixed)
            second.append(chance)
        for row in first + second:
            print(" ".join("%.6f" % x for x in row))


main()
