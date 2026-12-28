import sys


def contamination(pages, items, right, m, tau):
    seen = set()
    for pg in pages:
        for i in range(len(pg) - m + 1):
            seen.add(tuple(pg[i:i + m]))
    scores = []
    flagged = 0
    clean_right = 0
    clean = 0
    for it, r in zip(items, right):
        total = len(it) - m + 1
        h = 0
        for i in range(total):
            if tuple(it[i:i + m]) in seen:
                h += 1
        scores.append(h / total)
        if 100 * h >= tau * total:
            flagged += 1
        else:
            clean += 1
            clean_right += r
    acc_all = sum(right) / len(right)
    acc_clean = clean_right / clean if clean else -1.0
    return scores, flagged, acc_all, acc_clean


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, q, m, tau = (int(x) for x in data[at:at + 4])
        at += 4
        pages = []
        for _ in range(p):
            n = int(data[at])
            pages.append([int(x) for x in data[at + 1:at + 1 + n]])
            at += 1 + n
        items, right = [], []
        for _ in range(q):
            right.append(int(data[at]))
            n = int(data[at + 1])
            items.append([int(x) for x in data[at + 2:at + 2 + n]])
            at += 2 + n
        scores, flagged, acc_all, acc_clean = contamination(pages, items, right, m, tau)
        print("%d %.6f %.6f" % (flagged, acc_all, acc_clean))
        print(" ".join("%.6f" % s for s in scores))


main()
