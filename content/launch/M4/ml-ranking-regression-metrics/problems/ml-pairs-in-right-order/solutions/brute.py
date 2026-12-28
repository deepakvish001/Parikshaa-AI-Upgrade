import sys


def pair_order(search, grades, scores):
    right = tied = pairs = 0
    n = len(search)
    for i in range(n):
        for j in range(n):
            if search[i] == search[j] and grades[i] > grades[j]:
                pairs += 1
                if scores[i] > scores[j]:
                    right += 1
                elif scores[i] == scores[j]:
                    tied += 1
    if pairs == 0:
        return 0, 0, 0, -1.0
    return right, tied, pairs, (2 * right + tied) / (2 * pairs)


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n = data[at]
        at += 1
        search, grades, scores = data[at:at + n], data[at + n:at + 2 * n], data[at + 2 * n:at + 3 * n]
        at += 3 * n
        print("%d %d %d %.6f" % pair_order(search, grades, scores))


main()
