import sys
import numpy as np
import re
from collections import Counter


def one_spelling(words, keep):
    def key(w):
        w = re.sub("oo+", "u", re.sub("ee+", "i", w))
        w = w.replace("ph", "f").replace("w", "v").replace("z", "j")
        w = re.sub("([bcdgjkt])h+", r"\1", w)
        w = re.sub(r"(.)\1+", r"\1", w)
        if len(w) >= 4 and re.search("[aeiou]n$", w):
            w = w[:-1]
        return w

    kept = set(keep)
    count = Counter(w for w in words if w not in kept)
    best = {}
    group = {}
    for w, c in count.items():
        k = group[w] = key(w)
        rank = (-c, len(w), w)
        if k not in best or -c < best[k][0]:
            best[k] = rank
    new = [w if w in kept else best[group[w]][2] for w in words]
    changed = sum(a != b for a, b in zip(words, new))
    return new, changed, len(set(new))


def main():
    lines = sys.stdin.read().split("\n")
    for case in range(int(lines[0])):
        words = lines[2 + 3 * case].split()
        keep = lines[3 + 3 * case].split()[1:]
        new, changed, spellings = one_spelling(words, keep)
        print("%d %d" % (changed, spellings))
        print(" ".join(new))


main()
