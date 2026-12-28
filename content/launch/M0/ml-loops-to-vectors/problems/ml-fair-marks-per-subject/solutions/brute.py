import sys


def fair_marks(marks, n, d):
    fair = [[0.0] * d for _ in range(n)]
    for j in range(d):
        column = [marks[i][j] for i in range(n)]
        low, high = min(column), max(column)
        if low == high:
            continue
        average = sum(column) / n
        for i in range(n):
            fair[i][j] = (column[i] - average) / (high - low)
    return fair


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        marks = []
        for _ in range(n):
            marks.append([float(x) for x in data[at:at + d]])
            at += d
        for row in fair_marks(marks, n, d):
            print(" ".join("%.6f" % v for v in row))


main()
