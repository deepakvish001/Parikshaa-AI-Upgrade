import sys


def rank_quality(scores, fraud):
    bad = [s for s, f in zip(scores, fraud) if f == 1]
    good = [s for s, f in zip(scores, fraud) if f == 0]
    if not bad or not good:
        return 0.5, 0.0
    points = 0.0
    for a in bad:
        for b in good:
            if a > b:
                points += 1
            elif a == b:
                points += 0.5
    best = 0.0
    for x in set(scores):
        caught = len([s for s in bad if s >= x]) / len(bad)
        false = len([s for s in good if s >= x]) / len(good)
        best = max(best, caught - false)
    return points / (len(bad) * len(good)), best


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
        print("%.6f %.6f" % rank_quality(scores, fraud))


main()
