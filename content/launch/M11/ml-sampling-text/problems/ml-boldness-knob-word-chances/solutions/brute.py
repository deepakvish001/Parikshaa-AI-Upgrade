import sys


def chance(scores, i, temp):
    if temp == 0:
        high = max(scores)
        return 1.0 / scores.count(high) if scores[i] == high else 0.0
    total = 0.0
    for s in scores:
        power = (s - scores[i]) / temp
        if power > 600:
            return 0.0
        total += math.exp(power)
    return 1.0 / total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        scores = [float(x) for x in data[at:at + n]]
        at += n
        temps = [float(x) for x in data[at:at + k]]
        at += k
        for temp in temps:
            print(" ".join("%.6f" % chance(scores, i, temp) for i in range(n)))


import math
main()
