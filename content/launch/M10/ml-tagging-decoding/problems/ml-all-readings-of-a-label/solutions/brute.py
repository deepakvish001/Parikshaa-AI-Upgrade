import sys
import itertools
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, K, L = (int(x) for x in data[at:at + 3])
        at += 3
        label = [int(x) for x in data[at:at + L]]
        at += L
        logp = [[float(x) for x in data[at + i * K:at + i * K + K]] for i in range(T)]
        at += T * K
        found = []
        for path in itertools.product(range(K), repeat=T):
            said = [s for s, _ in itertools.groupby(path) if s != 0]
            if said == label:
                found.append(sum(logp[i][s] for i, s in enumerate(path)))
        if not found:
            print("impossible")
        else:
            top = max(found)
            print("%.6f" % (top + math.log(math.fsum(math.exp(v - top) for v in found))))


main()
