import sys


def scale_both(old, new):
    d = len(old[0])
    first = [[0.0] * d for _ in old]
    second = [[0.0] * d for _ in new]
    for j in range(d):
        column = [row[j] for row in old]
        mean = sum(column) / len(column)
        spread = (sum((x - mean) ** 2 for x in column) / len(column)) ** 0.5
        if max(column) == min(column):
            spread = 1.0
        for i in range(len(old)):
            first[i][j] = (old[i][j] - mean) / spread
        for i in range(len(new)):
            second[i][j] = (new[i][j] - mean) / spread
    return first, second


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, b, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rows = []
        for _ in range(a + b):
            rows.append([float(x) for x in data[at:at + d]])
            at += d
        for table in scale_both(rows[:a], rows[a:]):
            for row in table:
                print(" ".join("%.6f" % v for v in row))


main()
