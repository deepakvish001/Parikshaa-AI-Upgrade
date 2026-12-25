import sys


def fits(p, s):
    n = len(s)
    row = [True] + [False] * n
    for c in p:
        if c == "*":
            seen = False
            for j in range(n + 1):
                row[j], seen = seen, seen or row[j]
        else:
            for j in range(n, 0, -1):
                row[j] = row[j - 1] and (c == "?" or c == s[j - 1])
            row[0] = False
    return row[n]


def count_fits(p, labels):
    total = 0
    for i, label in enumerate(labels):
        total += fits(p, label)  # viz: label
    return total


def main():
    data = sys.stdin.read().split()
    print(count_fits(data[0], data[2:]))


main()
