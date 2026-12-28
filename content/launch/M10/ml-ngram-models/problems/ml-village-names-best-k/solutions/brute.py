import sys
import math


def pairs(names):
    for name in names:
        marked = ["START"] + list(name) + ["END"]
        for i in range(1, len(marked)):
            yield marked[i - 1], marked[i]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, d, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        train = data[at:at + m]
        dev = data[at + m:at + m + d]
        ks = [float(x) for x in data[at + m + d:at + m + d + q]]
        at += m + d + q
        seen, total = {}, {}
        for a, b in pairs(train):
            seen[a, b] = seen.get((a, b), 0) + 1
            total[a] = total.get(a, 0) + 1
        scores = []
        for k in ks:
            logs = []
            for a, b in pairs(dev):
                top = seen.get((a, b), 0) + k
                bottom = total.get(a, 0) + 27 * k
                if top == 0:
                    logs = None
                    break
                logs.append(math.log(top) - math.log(bottom))
            scores.append(math.inf if logs is None else math.exp(-math.fsum(logs) / len(logs)))
        low = min(scores)
        best = min(k for k, s in zip(ks, scores) if s <= low * (1 + 1e-9))
        print("%.6f" % best)
        print(" ".join("%.6f" % s for s in scores))


main()
