import sys


def best_score(a, b, k):
    m = len(b)
    best = [0] * (m + 1)
    end = [0] * (m + 1)
    for ch in a:
        next_best = [0] * (m + 1)
        next_end = [0] * (m + 1)
        for j in range(1, m + 1):
            top = best[j] if best[j] > next_best[j - 1] else next_best[j - 1]
            if ch == b[j - 1]:
                here = best[j - 1] + 1
                if end[j - 1] and end[j - 1] + 1 + k > here:
                    here = end[j - 1] + 1 + k
                next_end[j] = here
                if here > top:
                    top = here
            next_best[j] = top
        best, end = next_best, next_end  # viz: row
    row = [(0, 0)] * (m + 1)
    for i, ch in enumerate(a):
        new = [(0, 0)] * (m + 1)
        for j in range(1, m + 1):
            top = max(row[j], new[j - 1])
            if ch == b[j - 1]:
                extra = k if i and j > 1 and a[i - 1] == b[j - 2] else 0
                top = max(top, (row[j - 1][0] + 1, row[j - 1][1] + extra))
            new[j] = top
        row = new
    return row[m][0] + row[m][1]


def main():
    a, b, k = sys.stdin.read().split()
    print(best_score(a, b, int(k)))


main()
