import sys


def hottest(readings, k):
    wards = {}
    for ward, patient, temp in readings:
        wards.setdefault(ward, []).append((temp, patient))
    result = []
    for ward, rows in wards.items():
        names = []
        while rows and len(names) < k:
            best = 0
            for i in range(1, len(rows)):
                if rows[i][0] > rows[best][0]:
                    best = i
            names.append(rows.pop(best)[1])
        result.append((ward, names))
    return result


data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
rows = ((data[i], data[i + 1], int(data[i + 2])) for i in range(2, 2 + 3 * n, 3))
for ward, names in hottest(rows, k):
    print(ward, *names)
