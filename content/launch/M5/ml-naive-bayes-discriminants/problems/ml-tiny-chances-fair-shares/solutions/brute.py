import sys
from decimal import Decimal, getcontext


def main():
    getcontext().prec = 60
    getcontext().Emin = -99999999
    getcontext().Emax = 99999999
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K, F = int(data[at]), int(data[at + 1])
        at += 2
        prior = data[at:at + K]
        at += K
        weights = []
        for c in range(K):
            w = Decimal(prior[c])
            for x in data[at:at + F]:
                w *= Decimal(x)
            at += F
            weights.append(w)
        total = sum(weights)
        if total == 0:
            print(" ".join("%.8f" % float(p) for p in prior), "-inf")
        else:
            print(" ".join("%.8f" % float(w / total) for w in weights), "%.8f" % float(total.ln()))


main()
