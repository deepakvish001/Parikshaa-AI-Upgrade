import sys


def merge_roll(row, rules, base):
    while True:
        best = None
        for i in range(len(row) - 1):
            r = rules.get((row[i], row[i + 1]))
            if r is not None and (best is None or r < best):
                best = r
        if best is None:
            return row
        made, i = [], 0
        while i < len(row):
            if i + 1 < len(row) and rules.get((row[i], row[i + 1])) == best:
                made.append(base + best)
                i += 2
            else:
                made.append(row[i])
                i += 1
        row = made


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, m, base = data[at:at + 3]
        at += 3
        row = data[at:at + n]
        at += n
        rules = {}
        for r in range(m):
            rules[(data[at], data[at + 1])] = r
            at += 2
        row = merge_roll(row, rules, base)
        print(len(row))
        print(*row)


main()
