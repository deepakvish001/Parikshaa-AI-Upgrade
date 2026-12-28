import sys


def to_unit(row):
    size = sum(x * x for x in row) ** 0.5
    return [x / size for x in row] if size > 0 else [0.0] * len(row)


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def pick_notes(query, notes, k, lam):
    query = to_unit(query)
    unit = [to_unit(row) for row in notes]
    fit = [dot(query, row) for row in unit]
    free = list(range(len(notes)))
    ids, values = [], []
    for _ in range(k):
        table = []
        for i in free:
            echo = 0.0
            for j in ids:
                echo = max(echo, dot(unit[i], unit[j]))
            table.append(lam * fit[i] - (1 - lam) * echo)
        top = max(table)
        for i, value in zip(free, table):
            if value >= top - 1e-9:
                break
        free.remove(i)
        ids.append(i)
        values.append(value)
    return ids, values


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k, lam = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        query = [int(x) for x in data[at:at + d]]
        at += d
        notes = [[int(x) for x in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        ids, values = pick_notes(query, notes, k, lam)
        print(*ids)
        print(" ".join("%.6f" % v for v in values))


main()
