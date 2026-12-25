import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, e = A[1], A[2]
B, T = 300, 100000
live, placed, out, asked = [], 0, [], False


def stand():
    if kind == "tiny":
        p = rng.randint(1, 6)
    elif kind == "edge":
        p = rng.choice([1, 299, 300, 301, 302])
    elif kind == "long":
        p = rng.choice([301, 400, 1000, 50000, 100000, rng.randint(301, 2000)])
    elif kind == "end":
        p = rng.choice([1000, 50000, 100000, 500, 7])
    elif kind == "p300":
        p = 300
    elif kind == "p301":
        p = 301
    elif kind == "small":
        p = rng.randint(1, 300)
    elif kind == "one":
        p = 1
    elif kind == "huge":
        p = rng.randint(50000, T)
    else:
        p = rng.choice([rng.randint(1, 10), rng.randint(1, 600), rng.randint(1, T)])
    if kind in ("p301", "p300", "small", "one"):
        return p, 0, p
    if kind == "end" and rng.random() < 0.6:
        s = T % p
        return p, s, rng.randint(1, p - s)
    s = rng.randrange(p)
    d = rng.choice([1, p - s, rng.randint(1, p - s)])
    return p, s, d


def minute():
    if kind == "tiny":
        return rng.randint(0, 14)
    if kind in ("edge", "p300", "p301"):
        return rng.choice([0, 299, 300, 301, 599, 600, 601, 602, rng.randint(0, 2000), T])
    if kind == "long":
        return rng.choice([rng.randint(0, 3000), 49999, 50000, T - 1, T, 511, 512, 1023, 1024])
    if kind == "end":
        return rng.choice([T, T, T - 1, 99000, 0])
    return rng.choice([T, rng.randint(0, T), rng.randint(0, T)])


adds_first = kind in ("p301", "p300", "small", "one", "huge", "heavy")
for i in range(e):
    if adds_first:
        what = 1 if i < e // 2 else 3
    elif kind == "churn":
        what = 3 if i % 4 == 3 else (2 if i % 4 == 2 and live else 1)
    else:
        what = rng.choice([1, 1, 2, 3, 3])
    if i == e - 1:
        what = 3
    if what == 2 and not live:
        what = 1
    if what == 1:
        placed += 1
        live.append(placed)
        out.append("1 %d %d %d" % stand())
    elif what == 2:
        k = rng.randrange(len(live))
        live[k], live[-1] = live[-1], live[k]
        out.append("2 %d" % live.pop())
    else:
        out.append("3 %d" % minute())
print(e)
print("\n".join(out))
