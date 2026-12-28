import sys
import math


def softened_loss(logits, labels, weight, soft):
    k = len(weight)
    loss = floor = share = 0.0
    for row, y in zip(logits, labels):
        top = max(row)
        log_total = top + math.log(sum(math.exp(v - top) for v in row))
        target = [soft / k + (1.0 - soft if c == y else 0.0) for c in range(k)]
        need = [w * q for w, q in zip(weight, target)]
        whole = sum(need)
        for c in range(k):
            loss -= need[c] * (row[c] - log_total)
            if need[c] > 0:
                floor -= need[c] * math.log(need[c] / whole)
        share += weight[y]
    return loss / share, floor / share


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, soft = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        weight = [float(x) for x in data[at:at + k]]
        at += k
        labels = [int(x) for x in data[at:at + n]]
        at += n
        logits = []
        for _ in range(n):
            logits.append([float(x) for x in data[at:at + k]])
            at += k
        print("%.6f %.6f" % softened_loss(logits, labels, weight, soft))


main()
