import sys


def first_largest(values, slack):
    top = max(values)
    for c, v in enumerate(values):
        if v >= top - slack:
            return c


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, n, C = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        votes = [[0] * C for _ in range(n)]
        total = [[0.0] * C for _ in range(n)]
        for _ in range(T):
            for i in range(n):
                row = [float(x) for x in data[at:at + C]]
                at += C
                votes[i][first_largest(row, 0)] += 1
                for c in range(C):
                    total[i][c] += row[c]
        for i in range(n):
            means = [v / T for v in total[i]]
            soft = first_largest(means, 1e-9)
            print("%d %d %.6f" % (first_largest(votes[i], 0), soft, means[soft]))


main()
