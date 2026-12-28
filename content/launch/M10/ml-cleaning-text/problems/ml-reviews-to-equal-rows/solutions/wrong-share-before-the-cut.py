import sys
import numpy as np
from collections import Counter


def reviews_to_rows(train, new, min_count, max_words, width):
    count = Counter(w for review in train for w in review)
    words = [w for w in count if count[w] >= min_count]
    words.sort(key=lambda w: (-count[w], w))
    words = words[:max_words]
    number = {w: i + 2 for i, w in enumerate(words)}
    ids = np.zeros((len(new), width), dtype=np.int64)
    mask = np.zeros((len(new), width), dtype=np.int64)
    for i, review in enumerate(new):
        kept = [number.get(w, 1) for w in review[-width:]]
        ids[i, :len(kept)] = kept
        mask[i, :len(kept)] = 1
    real = int(mask.sum())
    every = [w for review in new for w in review]
    share = sum(w not in number for w in every) / len(every) if every else 0.0
    return words, ids, mask, share


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    out = []
    for _ in range(int(lines[0])):
        a, b, min_count, max_words, width = map(int, lines[at].split())
        at += 1
        train = [lines[at + i].split()[1:] for i in range(a)]
        at += a
        new = [lines[at + i].split()[1:] for i in range(b)]
        at += b
        words, ids, mask, share = reviews_to_rows(train, new, min_count, max_words, width)
        out.append("%d %.6f" % (len(words) + 2, share))
        for row in ids.tolist():
            out.append(" ".join(map(str, row)))
        for row in mask.tolist():
            out.append(" ".join(map(str, row)))
    print("\n".join(out))


main()
