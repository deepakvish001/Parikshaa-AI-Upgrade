import sys


def shelf_cost(s, t, p, q, w):
    m = len(t)
    older = []
    last = [j * p for j in range(m + 1)]
    for i in range(1, len(s) + 1):
        row = [i * q] + [0] * m
        for j in range(1, m + 1):
            best = last[j] + q
            if last[j - 1] + w < best:
                best = last[j - 1] + w
            if row[j - 1] + p < best:
                best = row[j - 1] + p
            if s[i - 1] == t[j - 1] and last[j - 1] < best:
                best = last[j - 1]
            if i > 1 and j > 1 and s[i - 1] == t[j - 2] and s[i - 2] == t[j - 1] and older[j - 2] + w < best:
                best = older[j - 2] + w
            row[j] = best
        older, last = last, row  # viz: row
    return last[m]


def main():
    s, t, p, q, w = sys.stdin.read().split()
    print(shelf_cost(s, t, int(p), int(q), int(w)))


main()
