import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, top, rate, kind = A[1:6]
a, t = arr(n, 1, top), arr(n, 1, rate)
b, s = arr(m, 1, top), arr(m, 1, rate)
if kind == "narrow":
    # big jars with small openings
    big = sorted(a, reverse=True)
    t.sort()
    a = big
if kind == "equal":
    a, t = [top] * n, [rate] * n
if kind == "coarse":
    # heavy powders that flow slowly
    b.sort()
    s.sort(reverse=True)
if kind == "groups":
    for i in range(n):
        if rng.random() < 0.3:
            a[i], t[i] = rng.randint(max(1, top // 2), top), 1
        else:
            t[i] = rate
    for j in range(m):
        if rng.random() < 0.3:
            b[j], s[j] = rng.randint(max(1, top // 2), top), 1
        else:
            b[j], s[j] = rng.randint(1, max(1, top // 4)), rate


def fit(give, room, gap):
    # change the powders so that exactly gap grams of room are left, as far as possible
    left = sum(room) - gap
    total = sum(give)
    out = [max(1, min(10**6, x * max(1, left) // total)) for x in give]
    miss = left - sum(out)
    for j in range(len(out)):
        if miss == 0:
            break
        new = max(1, min(10**6, out[j] + miss))
        miss -= new - out[j]
        out[j] = new
    return out


if kind == "loose":
    b = fit(b, a, sum(a) // 2)
elif kind == "over":
    b = fit(b, a, -1)
elif kind != "free":
    b = fit(b, a, rng.choice([0, 0, 1, 2]) if top < 100 else rng.choice([0, 1, top]))
pairs = list(zip(a, t))
rng.shuffle(pairs)
powders = list(zip(b, s))
rng.shuffle(powders)
print(n, m)
for x, y in pairs + powders:
    print(x, y)
