import sys
from decimal import Decimal, getcontext

getcontext().prec = 60


def surprise(power):
    if power < -100:
        return Decimal(0)
    return (1 + power.exp()).ln()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c = int(data[at]), Decimal(data[at + 1])
        at += 2
        logits = [Decimal(x) for x in data[at:at + n]]
        at += n
        labels = data[at:at + n]
        at += n
        losses = [c * surprise(-z) if y == "1" else surprise(z) for z, y in zip(logits, labels)]
        print(" ".join("%.6f" % float(v) for v in losses))
        print("%.6f" % float(sum(losses) / n))


main()
