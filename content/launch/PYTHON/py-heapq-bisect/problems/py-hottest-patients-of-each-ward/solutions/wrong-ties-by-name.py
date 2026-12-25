import heapq
import sys


def hottest(readings, k):
    wards = {}
    for ward, patient, temp in readings:
        wards.setdefault(ward, []).append((patient, temp))
    result = []
    for ward, rows in wards.items():
        top = heapq.nlargest(k, rows, key=lambda row: (row[1], row[0]))
        result.append((ward, [patient for patient, _ in top]))
    return result


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    readings = ((data[i], data[i + 1], int(data[i + 2])) for i in range(2, 2 + 3 * n, 3))
    out = [" ".join([ward] + names) for ward, names in hottest(readings, k)]
    print("\n".join(out))


main()
