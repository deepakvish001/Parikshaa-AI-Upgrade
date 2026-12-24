import sys


def count_splits(p, s):
    mod = 1000000007
    m = len(s)
    row = [1] + [0] * m
    for c in p:
        new = [0] * (m + 1)
        if c == "*":
            total = 0
            for j in range(m + 1):
                total = (total + row[j]) % mod
                new[j] = total
        else:
            for j in range(1, m + 1):
                if c == "?" or c == s[j - 1]:
                    new[j] = row[j - 1]
        row = [min(v, 1) for v in new]
        full = row[m]  # viz: block
    return row[m]


def main():
    p, s = sys.stdin.read().split()
    print(count_splits(p, s))


main()
