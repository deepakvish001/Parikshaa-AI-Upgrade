import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m, group, epochs = [int(v) for v in data[at:at + 5]]
        rate = float(data[at + 5])
        at += 6
        w = [float(v) for v in data[at:at + d]]
        at += d
        sizes = [int(v) for v in data[at:at + m]]
        at += m
        rows = []
        for _ in range(n):
            rows.append([float(v) for v in data[at:at + d + 1]])
            at += d + 1
        batches, first = [], 0
        for i in range(0, m, group):
            size = sum(sizes[i:i + group])
            batches.append(rows[first:first + size])
            first += size
        for _ in range(epochs):
            for batch in batches:
                slope = [0.0] * d
                for row in batch:
                    miss = sum(a * b for a, b in zip(w, row)) - row[d]
                    for j in range(d):
                        slope[j] += 2 * miss * row[j] / len(batch)
                w = [a - rate * s for a, s in zip(w, slope)]
        print(" ".join("%.6f" % v for v in w))


main()
