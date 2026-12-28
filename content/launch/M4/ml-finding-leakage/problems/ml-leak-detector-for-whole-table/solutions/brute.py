import sys


def strength(numbers, y):
    ones = [v for v, a in zip(numbers, y) if a == 1]
    zeros = [v for v, a in zip(numbers, y) if a == 0]
    if not ones or not zeros:
        return 0.5
    twice = 0
    for a in ones:
        for b in zeros:
            if a > b:
                twice += 2
            elif a == b:
                twice += 1
    p = twice / (2 * len(ones) * len(zeros))
    return max(p, 1 - p)


def cell(word):
    return None if word == "nan" else float(word)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, u, d, bar = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        train = [[cell(w) for w in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        y = [int(w) for w in data[at:at + n]]
        at += n
        test = [[cell(w) for w in data[at + i * d:at + i * d + d]] for i in range(u)]
        at += u * d
        print(sum(1 for row in test if any(row == other for other in train)))
        for j in range(d):
            column = [row[j] for row in train]
            there = [(v, a) for v, a in zip(column, y) if v is not None]
            value = strength([v for v, a in there], [a for v, a in there])
            gap = strength([1 if v is None else 0 for v in column], y)
            code = 0
            if value >= bar - 1e-9:
                code = 1
            elif gap >= bar - 1e-9:
                code = 2
            elif len(there) == n and all(v == int(v) for v in column) and len(set(column)) == n:
                code = 3
            print("%.6f %.6f %d" % (value, gap, code))


main()
