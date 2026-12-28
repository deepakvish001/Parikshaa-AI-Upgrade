import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, batch, passes, shift = [int(v) for v in data[at:at + 5]]
        rate = float(data[at + 5])
        at += 6
        order = [int(v) for v in data[at:at + n]]
        at += n
        rows = []
        for _ in range(n):
            rows.append(([float(v) for v in data[at:at + d]], int(data[at + d])))
            at += d + 1
        b, w = 0.0, [0.0] * d
        losses = []
        for e in range(passes):
            held, pull_b, pull = 0, 0.0, [0.0] * d
            for i in range(n):
                x, y = rows[order[(i + e * shift) % n]]
                z = b + sum(w[j] * x[j] for j in range(d))
                miss = 1 / (1 + math.exp(-z)) - y
                held += 1
                pull_b += miss
                for j in range(d):
                    pull[j] += miss * x[j]
                if held == batch or i == n - 1:
                    b -= rate * pull_b / held
                    for j in range(d):
                        w[j] -= rate * pull[j] / held
                    held, pull_b, pull = 0, 0.0, [0.0] * d
            loss = 0.0
            for x, y in rows:
                z = b + sum(w[j] * x[j] for j in range(d))
                s = -z if y else z
                loss += s + math.log1p(math.exp(-s)) if s > 0 else math.log1p(math.exp(s))
            losses.append(loss / n)
        print(" ".join("%.9f" % v for v in losses))
        print(" ".join("%.9f" % v for v in [b] + w))


main()
