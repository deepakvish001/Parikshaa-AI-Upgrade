import sys
import math


def order_sum(row, k):
    total = 0.0
    for place, g in enumerate(row[:k], 1):
        total += (2 ** g - 1) / math.log(place + 1, 2)
    return total


def search_marks(grades, shown, k):
    recall = first = order = 0.0
    counted = 0
    for row, seen in zip(grades, shown):
        useful = [i for i, g in enumerate(row) if g > 0]
        if not useful:
            continue
        counted += 1
        recall += len(set(useful) & set(seen[:k])) / len(useful)
        for place, i in enumerate(seen, 1):
            if row[i] > 0:
                first += 1 / place
                break
        order += order_sum([row[i] for i in seen], k) / order_sum(sorted(row, reverse=True), k)
    if counted == 0:
        return -1.0, -1.0, -1.0, 0
    return recall / counted, first / counted, order / counted, counted


def main():
    data = [int(z) for z in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        q, m, s, k = data[at:at + 4]
        at += 4
        grades = [data[at + i * m:at + i * m + m] for i in range(q)]
        at += q * m
        shown = [data[at + i * s:at + i * s + s] for i in range(q)]
        at += q * s
        print("%.6f %.6f %.6f %d" % search_marks(grades, shown, k))


main()
