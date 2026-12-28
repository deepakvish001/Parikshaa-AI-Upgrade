import sys


def column_scores(table, late, p):
    n = len(table)
    common = max(late.count(0), late.count(1))
    scores, suspects = [], []
    for j in range(len(table[0])):
        column = [row[j] for row in table]
        best = 0
        for cut in [min(column) - 1] + sorted(set(column)):
            above = 0
            for x, y in zip(column, late):
                if (1 if x > cut else 0) == y:
                    above += 1
            best = max(best, above, n - above)
        scores.append(best / n)
        if n - common > 0 and 100 * (n - best) <= p * (n - common):
            suspects.append(j)
    return common / n, scores, suspects


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d, p = data[at:at + 3]
        at += 3
        table = [data[at + i * d:at + (i + 1) * d] for i in range(n)]
        at += n * d
        late = data[at:at + n]
        at += n
        base, scores, suspects = column_scores(table, late, p)
        print("%.6f" % base)
        print(" ".join("%.6f" % x for x in scores))
        print(" ".join(map(str, suspects)) if suspects else "-1")


main()
