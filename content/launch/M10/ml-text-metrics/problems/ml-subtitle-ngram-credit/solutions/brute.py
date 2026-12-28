import sys


def times(gram, text):
    n = len(gram)
    return sum(1 for i in range(len(text) - n + 1) if text[i:i + n] == gram)


def subtitle_score(candidates, references, top):
    p = []
    for n in range(1, top + 1):
        good = total = 0
        for cand, refs in zip(candidates, references):
            done = []
            for i in range(len(cand) - n + 1):
                gram = cand[i:i + n]
                total += 1
                if gram not in done:
                    done.append(gram)
                    good += min(times(gram, cand), max(times(gram, ref) for ref in refs))
        p.append(good / total if total else 0.0)
    c = sum(len(cand) for cand in candidates)
    r = 0
    for cand, refs in zip(candidates, references):
        best = None
        for size in sorted(len(ref) for ref in refs):
            if best is None or abs(size - len(cand)) < abs(best - len(cand)):
                best = size
        r += best
    if c == 0:
        b = 0.0
    elif c < r:
        b = math.exp(1 - r / c)
    else:
        b = 1.0
    product = 1.0
    for x in p:
        product *= x
    return p, b, b * product ** (1 / top)


def main():
    data = sys.stdin.read().split()
    at = 1

    def text():
        nonlocal at
        m = int(data[at])
        at += 1 + m
        return data[at - m:at]

    for _ in range(int(data[0])):
        s, top = int(data[at]), int(data[at + 1])
        at += 2
        candidates, references = [], []
        for _ in range(s):
            q = int(data[at])
            at += 1
            candidates.append(text())
            references.append([text() for _ in range(q)])
        p, b, score = subtitle_score(candidates, references, top)
        print(" ".join("%.6f" % x for x in p + [b, score]))


import math
main()
