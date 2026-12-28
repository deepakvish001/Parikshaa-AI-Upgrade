import sys
import math


def best_k(train, dev, ks):
    seen, total = {}, {}
    for name in train:
        a = "START"
        for b in list(name) + ["END"]:
            seen[a, b] = seen.get((a, b), 0) + 1
            total[a] = total.get(a, 0) + 1
            a = b
    scores = []
    for k in ks:
        add, count = 0.0, 0
        for name in dev:
            a = "START"
            for b in list(name) + ["END"]:
                top = seen.get((a, b), 0) + k
                add = add - math.log(top / (total.get(a, 0) + 27 * k)) if top > 0 else math.inf
                count += 1
                a = b
        scores.append(math.exp(add / count))
    low = min(scores)
    return min(k for k, s in zip(ks, scores) if s <= low * (1 + 1e-9)), scores


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, d, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        train = data[at:at + m]
        at += m
        dev = data[at:at + d]
        at += d
        ks = [float(x) for x in data[at:at + q]]
        at += q
        k, scores = best_k(train, dev, ks)
        print("%.6f" % k)
        print(" ".join("%.6f" % s for s in scores))


main()
