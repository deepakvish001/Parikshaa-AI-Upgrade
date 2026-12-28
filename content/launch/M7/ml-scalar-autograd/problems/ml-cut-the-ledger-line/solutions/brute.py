import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        a, w, b = [float(v) for v in data[at + 1:at + 4]]
        at += 4
        xs = [float(v) for v in data[at:at + n]]
        ms = [float(v) for v in data[at + n:at + 2 * n]]
        at += 2 * n
        targets = []
        for i in range(n):
            y = ms[i]
            if i + 1 < n:
                y += a * math.tanh(w * xs[i + 1] + b)
            targets.append(y)
        loss = da = dw = db = 0.0
        for x, y in zip(xs, targets):
            bent = math.tanh(w * x + b)
            miss = a * bent - y
            loss += miss * miss / n
            da += 2 * miss * bent / n
            dw += 2 * miss * a * (1 - bent * bent) * x / n
            db += 2 * miss * a * (1 - bent * bent) / n
        print("%.6f %.6f %.6f %.6f" % (loss, da, dw, db))


main()
