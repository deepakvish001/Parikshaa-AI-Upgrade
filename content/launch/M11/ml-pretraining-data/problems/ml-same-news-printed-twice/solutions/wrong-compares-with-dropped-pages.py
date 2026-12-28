import sys
import re
import numpy as np


def dedup_pages(pages, k, p):
    exact = {}
    kept = []
    out = []
    for i, page in enumerate(pages, start=1):
        words = tuple(re.sub(r"[^a-z0-9]+", " ", page.lower()).split())
        if words in exact:
            out.append("exact %d" % exact[words])
            continue
        sh = {words} if len(words) < k else set(zip(*(words[j:] for j in range(k))))
        best, bc, bu = 0, 0, 1
        for j, other in kept:
            c = len(sh & other)
            u = len(sh) + len(other) - c
            if 100 * c >= p * u and (best == 0 or c * bu > bc * u):
                best, bc, bu = j, c, u
        kept.append((i, sh))
        exact.setdefault(words, i)
        if best:
            out.append("near %d" % best)
        else:
            out.append("keep")
            exact[words] = i
            kept.append((i, sh))
    return out


def main():
    data = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(data[0])):
        n, k, p = map(int, data[at].split())
        for v in dedup_pages(data[at + 1:at + 1 + n], k, p):
            print(v)
        at += 1 + n


main()
