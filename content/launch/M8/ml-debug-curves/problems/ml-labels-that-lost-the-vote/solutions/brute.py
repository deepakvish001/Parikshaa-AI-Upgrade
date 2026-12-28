import sys


def line_passed(rows, labels, c, value):
    total = 0
    count = 0
    for row, label in zip(rows, labels):
        if label == c:
            total += row[c]
            count += 1
    return count > 0 and value * count >= total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        at += 2
        labels, rows = [], []
        for _ in range(n):
            labels.append(data[at])
            rows.append(data[at + 1:at + 1 + k])
            at += 1 + k
        found = []
        for i in range(n):
            own = rows[i][labels[i]]
            pick = None
            for c in range(k):
                v = rows[i][c]
                if v > own and line_passed(rows, labels, c, v):
                    if pick is None or v > rows[i][pick]:
                        pick = c
            if pick is not None:
                found.append((own - rows[i][pick], i, pick))
        found.sort()
        print(len(found))
        for minus_gap, i, pick in found:
            print(i, pick, -minus_gap)


main()
