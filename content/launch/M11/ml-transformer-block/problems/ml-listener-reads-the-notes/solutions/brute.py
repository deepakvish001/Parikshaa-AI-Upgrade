import sys
import math


def times(row, M):
    return [math.fsum(x * M[i][j] for i, x in enumerate(row)) for j in range(len(M[0]))]


def clean(row):
    mean = math.fsum(row) / len(row)
    var = math.fsum((x - mean) ** 2 for x in row) / len(row)
    return [(x - mean) / math.sqrt(var + 1e-5) for x in row]


def look(asker, rows, heads, q, k, v, o):
    ask = times(asker, q)
    keys = [times(r, k) for r in rows]
    vals = [times(r, v) for r in rows]
    size = len(asker) // heads
    joined = []
    for h in range(heads):
        part = range(h * size, h * size + size)
        scores = [sum(ask[i] * key[i] for i in part) / math.sqrt(size) for key in keys]
        top = max(scores)
        w = [math.exp(s - top) for s in scores]
        mass = sum(w)
        joined += [sum(a * val[i] for a, val in zip(w, vals)) / mass for i in part]
    return times(joined, o)


def add(a, b):
    return [x + y for x, y in zip(a, b)]


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        B, T, S, d, heads, m = map(int, lines[at].split())
        lens = list(map(int, lines[at + 1].split()))
        at += 2

        def table(n):
            nonlocal at
            at += n
            return [list(map(float, r.split())) for r in lines[at - n:at]]

        letters = [table(T) for _ in range(B)]
        notes = [table(S) for _ in range(B)]
        own = [table(d) for _ in range(4)]
        cross = [table(d) for _ in range(4)]
        f1, f2 = table(d), table(m)
        for b in range(B):
            words = [clean(r) for r in letters[b]]
            for place in range(T):
                y = add(letters[b][place], look(words[place], words[:place + 1], heads, *own))
                y = add(y, look(clean(y), notes[b][:lens[b]], heads, *cross))
                wide = [max(0.0, x) for x in times(clean(y), f1)]
                y = add(y, times(wide, f2))
                print(" ".join("%.6f" % x for x in y))


main()
