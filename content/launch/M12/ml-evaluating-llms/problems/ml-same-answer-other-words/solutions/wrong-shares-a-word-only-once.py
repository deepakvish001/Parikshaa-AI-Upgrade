import sys
import numpy as np


def words_of(text, fillers):
    kept = "".join(ch if ch.isalnum() else " " for ch in text.lower())
    return [w for w in kept.split() if w not in fillers]


def grade(reply, rights, fillers):
    mine = words_of(reply, fillers)
    theirs = [words_of(right, fillers) for right in rights]
    strict = int(any(words == mine for words in theirs))
    place = {}
    for words in [mine] + theirs:
        for w in words:
            place.setdefault(w, len(place))
    counts = np.zeros((1 + len(theirs), len(place) + 1))
    for row, words in enumerate([mine] + theirs):
        for w in words:
            counts[row, place[w]] += 1
    shared = np.minimum(np.minimum(counts[0], counts[1:]), 1).sum(axis=1)
    total = counts[0].sum() + counts[1:].sum(axis=1)
    f = np.where(total > 0, 2 * shared / np.maximum(total, 1), 1.0)
    return strict, float(f.max())


def main():
    rows = sys.stdin.read().split("\n")
    t = int(rows[0])
    marks = np.zeros((t, 2))
    at = 1
    for i in range(t):
        r = int(rows[at])
        texts = [row[1:] for row in rows[at + 1:at + 3 + r]]
        at += 3 + r
        marks[i] = grade(texts[1], texts[2:], set(texts[0].split()))
        print("%d %.6f" % (marks[i, 0], marks[i, 1]))
    print("%.6f %.6f" % tuple(marks.mean(axis=0)))


main()
