import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, p, m, k = (int(x) for x in data[at:at + 5])
        at += 5
        place, read = [], []
        for i in range(n):
            place.append([int(x) for x in data[at:at + d]])
            read.append([float(x) for x in data[at + d:at + d + p]])
            at += d + p
        for _ in range(m):
            v = [int(x) for x in data[at:at + d]]
            at += d
            order = sorted((sum((a - b) ** 2 for a, b in zip(place[i], v)), i) for i in range(n))
            out = []
            for c in range(p):
                total = 0.0
                for far, i in order[:k]:
                    total += read[i][c]
                out.append("%.6f" % (total / k))
            print(" ".join(out))


main()
