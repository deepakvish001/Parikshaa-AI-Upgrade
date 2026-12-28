import sys


def average_precision(scores, fraud):
    total = sum(fraud)
    if total == 0:
        return 0.0
    mark, before = 0.0, 0.0
    for x in sorted(set(scores), reverse=True):
        flagged = [f for s, f in zip(scores, fraud) if s >= x]
        found = sum(flagged)
        mark += (found / total - before) * (found / len(flagged))
        before = found / total
    return mark


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        scores = [float(x) for x in data[at:at + n]]
        at += n
        fraud = [int(x) for x in data[at:at + n]]
        at += n
        print("%.6f" % average_precision(scores, fraud))


main()
