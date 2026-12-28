import sys
import re
from collections import Counter

import numpy as np


def clean(text):
    kept = [w for w in text.lower().split() if w not in ("a", "an", "the")]
    return re.sub(r"[^a-z0-9 ]", "", " ".join(kept)).split()


def match_scores(answer, accepted):
    mine = clean(answer)
    exact, f1 = [], []
    for text in accepted:
        gold = clean(text)
        exact.append(int(mine == gold))
        if not mine or not gold:
            f1.append(float(mine == gold))
            continue
        common = sum((Counter(mine) & Counter(gold)).values())
        if common == 0:
            f1.append(0.0)
            continue
        p, r = common / len(mine), common / len(gold)
        f1.append(2 * p * r / (p + r))
    return int(np.max(exact)), float(np.max(f1))


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        k = int(rows[at])
        exact, f1 = match_scores(rows[at + 1], rows[at + 2:at + 2 + k])
        at += 2 + k
        print("%d %.6f" % (exact, f1))


main()
