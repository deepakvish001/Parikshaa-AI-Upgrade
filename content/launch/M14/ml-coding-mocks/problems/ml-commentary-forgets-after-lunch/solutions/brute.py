import sys
import math


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1

    def take(count):
        nonlocal at
        got = [[float(v) for v in r] for r in rows[at:at + count]]
        at += count
        return got

    def times(row, table):
        return [sum(a * line[j] for a, line in zip(row, table)) for j in range(len(table[0]))]

    for _ in range(int(rows[0][0])):
        n, d, m, r, W = (int(v) for v in rows[at])
        at += 1
        x, wq, wk, wv = take(n), take(d), take(d), take(d)
        fade = take(1)[0]
        keys = [times(row, wk) for row in x]
        values = [times(row, wv) for row in x]
        for t in range(n):
            q = times(x[t], wq)
            seen = []
            j = t
            while j >= 0 and t - j < W:
                seen.append((sum(a * b for a, b in zip(q, keys[j])) / math.sqrt(m) + fade[t - j], values[j]))
                j -= 1
            top = max(s for s, _ in seen)
            share = [math.exp(s - top) for s, _ in seen]
            print(" ".join("%.6f" % (sum(p * v[c] for p, (_, v) in zip(share, seen)) / sum(share)) for c in range(r)))


main()
