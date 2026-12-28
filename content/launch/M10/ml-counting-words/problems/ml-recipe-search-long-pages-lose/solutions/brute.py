import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, V, q, top = (int(x) for x in data[at:at + 4])
        k1, b = float(data[at + 4]), float(data[at + 5])
        at += 6
        lists = []
        for _ in range(N + q):
            size = int(data[at])
            lists.append(data[at + 1:at + 1 + size])
            at += 1 + size
        pages, queries = lists[:N], lists[N:]
        mean = sum(len(p) for p in pages) / N
        for query in queries:
            scores = [0.0] * N
            for w in query:
                having = sum(1 for p in pages if w in p)
                rare = math.log(1 + (N - having + 0.5) / (having + 0.5))
                for i, p in enumerate(pages):
                    f = p.count(w)
                    if f > 0:
                        size = 1 - b + b * len(p) / mean
                        scores[i] += rare * f * (k1 + 1) / (f + k1 * size)
            found = sorted((-round(s, 9), i) for i, s in enumerate(scores) if s > 0)[:top]
            print(" ".join([str(len(found))] + ["%d %.6f" % (i, -s) for s, i in found]))


main()
