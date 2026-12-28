import sys


def spread(points):
    total = 0.0
    for axis in range(len(points[0])):
        column = [p[axis] for p in points]
        # sum of squares minus the square of the sum over the count, kept exact as long as possible
        total += (len(column) * sum(x * x for x in column) - sum(column) ** 2) / len(column)
    return total


def four_gaps(A, B):
    low, high, total = float("inf"), 0.0, 0.0
    for a in A:
        for b in B:
            gap = sum((x - y) ** 2 for x, y in zip(a, b)) ** 0.5
            low = min(low, gap)
            high = max(high, gap)
            total += gap
    return low, high, total / (len(A) * len(B)), spread(A + B) - spread(A) - spread(B)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m, d = data[at:at + 3]
        at += 3
        rows = [data[at + i * d:at + i * d + d] for i in range(n + m)]
        at += (n + m) * d
        print("%.6f %.6f %.6f %.6f" % four_gaps(rows[:n], rows[n:]))


main()
