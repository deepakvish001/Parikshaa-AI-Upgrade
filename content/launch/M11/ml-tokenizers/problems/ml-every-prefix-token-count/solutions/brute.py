import sys


def encode(row, rules, base):
    while True:
        ranks = [rules[p] for p in zip(row, row[1:]) if p in rules]
        if not ranks:
            return row
        best = min(ranks)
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
        text = data[at:at + n]
        at += n
        rules = {}
        for r in range(m):
            rules[(data[at], data[at + 1])] = r
            at += 2
        print(*[len(encode(text[:i], rules, base)) for i in range(1, n + 1)])


main()
