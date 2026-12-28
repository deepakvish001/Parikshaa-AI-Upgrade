import sys


def mean_ap(rel, lengths, totals, k):
    at = 0
    points = []
    for size, total in zip(lengths, totals):
        shown = rel[at:at + size]
        at += size
        if total == 0:
            continue
        places = [j + 1 for j, r in enumerate(shown) if r == 1 and j + 1 <= k]
        score = 0.0
        for number, place in enumerate(places):
            score += (number + 1) / place
        points.append(score / min(k, total))
    if not points:
        return 0.0, 0
    return sum(points) / len(points), len(points)


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        q, k = data[at], data[at + 1]
        at += 2
        lengths = data[at:at + q]
        at += q
        totals = data[at:at + q]
        at += q
        size = sum(lengths)
        rel = data[at:at + size]
        at += size
        mean, used = mean_ap(rel, lengths, totals, k)
        print("%.6f %d" % (mean, used))


main()
