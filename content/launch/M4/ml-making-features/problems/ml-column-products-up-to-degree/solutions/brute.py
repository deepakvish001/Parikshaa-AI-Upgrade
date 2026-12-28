import sys


def lists(d, size, once):
    if size == 0:
        return [[]]
    out = []
    for head in lists(d, size - 1, once):
        start = 0 if not head else head[-1] + (1 if once else 0)
        for j in range(start, d):
            out.append(head + [j])
    return out


def how_many(d, degree, once):
    ways = [1] + [0] * degree
    for _ in range(d):
        if once:
            for g in range(degree, 0, -1):
                ways[g] += ways[g - 1]
        else:
            for g in range(1, degree + 1):
                ways[g] += ways[g - 1]
    return sum(ways[1:])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, degree, once = [int(x) for x in data[at:at + 4]]
        at += 4
        rows = []
        for _ in range(n):
            rows.append([float(x) for x in data[at:at + d]])
            at += d
        wanted = []
        for size in range(1, degree + 1):
            wanted += lists(d, size, once)
        table = []
        for row in rows:
            made = []
            for one in wanted:
                value = 1.0
                for j in one:
                    value *= row[j]
                made.append(value)
            table.append(made)
        print(len(wanted))
        print(" ".join("%.6f" % (sum(column) / n) for column in zip(*table)))
        print(" ".join("%.6f" % v for v in table[-1]))
    q = int(data[at])
    at += 1
    for _ in range(q):
        d, degree, once = [int(x) for x in data[at:at + 3]]
        at += 3
        print(how_many(d, degree, once))


main()
