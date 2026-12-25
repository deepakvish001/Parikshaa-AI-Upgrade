import sys


def best_score(a, b, k):
    # One best (score, ends in a pair) per cell, so a slightly lower score that could still chain is lost.
    m = len(b)
    row = [(0, 0)] * (m + 1)
    for ch in a:
        next_row = [(0, 0)] * (m + 1)
        for j in range(1, m + 1):
            top = max((row[j][0], 0), (next_row[j - 1][0], 0))
            if ch == b[j - 1]:
                score, chained = row[j - 1]
                here = (score + 1 + (k if chained else 0), 1)
                if here >= top:
                    top = here
            next_row[j] = top
        row = next_row
    return row[m][0]


def main():
    a, b, k = sys.stdin.read().split()
    print(best_score(a, b, int(k)))


main()
