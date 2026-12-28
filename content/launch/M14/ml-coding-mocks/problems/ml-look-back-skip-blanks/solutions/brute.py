import sys
import math


def times(row, w):
    return [math.fsum(a * r[c] for a, r in zip(row, w)) for c in range(len(w[0]))]


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1

    def take(count):
        nonlocal at
        got = [[float(v) for v in r] for r in rows[at:at + count]]
        at += count
        return got

    for _ in range(int(rows[0][0])):
        n, d, h, width = map(int, rows[at])
        at += 1
        x, wq, wk, wv = take(n), take(d), take(d), take(d)
        real = take(1)[0]
        q = [times(r, wq) for r in x]
        k = [times(r, wk) for r in x]
        v = [times(r, wv) for r in x]
        for i in range(n):
            seen = [j for j in range(i + 1) if real[j] == 1]
            out, top = [0.0] * width, 0.0
            if seen:
                s = [math.fsum(a * b for a, b in zip(q[i], k[j])) / math.sqrt(h) for j in seen]
                # the share of j is 1 over the sum of exp(other - own); a huge gap means share 0
                shares = []
                for own in s:
                    if max(s) - own > 700:
                        shares.append(0.0)
                    else:
                        shares.append(1.0 / sum(math.exp(o - own) for o in s))
                out = [sum(a * v[j][c] for a, j in zip(shares, seen)) for c in range(width)]
                top = max(shares)
            print(" ".join("%.6f" % z for z in out + [top]))


main()
