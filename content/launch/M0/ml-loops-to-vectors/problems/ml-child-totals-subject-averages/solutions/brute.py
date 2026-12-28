import sys


def totals_and_averages(marks, n, d):
    totals = []
    for i in range(n):
        s = 0.0
        for j in range(d):
            s += marks[i][j]
        totals.append(s)
    averages = []
    for j in range(d):
        s = 0.0
        for i in range(n):
            s += marks[i][j]
        averages.append(s / n)
    return totals, averages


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
        for row in totals_and_averages(marks, n, d):
            print(" ".join("%.6f" % v for v in row))


main()
