import sys
import math


def shift_of(before, after, b):
    known = sorted(v for v in before if v == v)
    edges = []
    for i in range(1, b):
        if known and known[i * len(known) // b] not in edges:
            edges.append(known[i * len(known) // b])
    bins = len(edges) + 2

    def shares(values):
        counts = [0.5] * bins
        for v in values:
            if v != v:
                counts[-1] += 1
            else:
                counts[sum(1 for e in edges if e <= v)] += 1
        return [c / sum(counts) for c in counts]

    return sum((q - p) * (math.log(q) - math.log(p)) for p, q in zip(shares(before), shares(after)))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, f, b = (int(v) for v in data[at:at + 4])
        at += 4
        cells = [float(v) for v in data[at:at + (n + m) * f]]
        at += (n + m) * f
        shifts = [shift_of(cells[j:n * f:f], cells[n * f + j::f], b) for j in range(f)]
        first = 0
        while shifts[first] < max(shifts) - 1e-9:
            first += 1
        print(" ".join("%.6f" % s for s in shifts))
        print(first)


main()
