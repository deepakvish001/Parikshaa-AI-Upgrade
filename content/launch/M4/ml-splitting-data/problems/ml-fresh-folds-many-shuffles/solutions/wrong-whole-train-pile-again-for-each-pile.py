import sys
import numpy as np


def score_shuffles(booth, packets, orders, k):
    # adds up the whole train pile again for every test pile
    booth = booth.tolist()
    packets = packets.tolist()
    n = len(booth)
    scores = []
    for order in orders.tolist():
        miss = 0.0
        for j in range(k):
            total = {}
            count = {}
            whole = 0
            for p, row in enumerate(order):
                if p % k != j:
                    b = booth[row]
                    total[b] = total.get(b, 0) + packets[row]
                    count[b] = count.get(b, 0) + 1
                    whole += packets[row]
            test = order[j::k]
            for row in test:
                b = booth[row]
                guess = total[b] / count[b] if b in count else whole / (n - len(test))
                miss += (packets[row] - guess) ** 2
        scores.append((miss / n) ** 0.5)
    scores = np.array(scores)
    spread = float(np.std(scores, ddof=1)) if len(scores) > 1 else 0.0
    return scores, float(scores.mean()), spread


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k, r = (int(x) for x in data[at:at + 3])
        at += 3
        booth = data[at:at + n].copy()
        packets = data[at + n:at + 2 * n].copy()
        at += 2 * n
        orders = data[at:at + r * n].reshape(r, n).copy()
        at += r * n
        scores, mean, spread = score_shuffles(booth, packets, orders, k)
        print(" ".join("%.6f" % s for s in scores))
        print("%.6f %.6f" % (mean, spread))


main()
