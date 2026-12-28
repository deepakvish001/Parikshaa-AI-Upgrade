import sys
import numpy as np


def distance(a, b):
    return sum(x != y for x, y in zip(a, b)) + abs(len(a) - len(b))
    row = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        new = [i]
        for j, y in enumerate(b, 1):
            best = row[j - 1] + (x != y)
            if row[j] + 1 < best:
                best = row[j] + 1
            if new[-1] + 1 < best:
                best = new[-1] + 1
            new.append(best)
        row = new
    return row[-1]


def pooled(pairs):
    wrong = np.array([distance(a, b) for a, b in pairs])
    size = np.array([len(a) for a, b in pairs])
    if size.sum() == 0:
        return float(wrong.sum() > 0)
    return wrong.sum() / size.sum()


def error_rates(refs, heard):
    wer = pooled([(a.split(), b.split()) for a, b in zip(refs, heard)])
    cer = pooled(list(zip(refs, heard)))
    return wer, cer


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n = int(rows[at])
        said = ["" if r == "-" else r for r in rows[at + 1:at + 1 + 2 * n]]
        at += 1 + 2 * n
        wer, cer = error_rates(said[0::2], said[1::2])
        print("%.6f %.6f" % (wer, cer))


main()
