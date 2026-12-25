import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, k, m, d, top = A[1], A[2], A[3], A[4], A[5]
rule = arr(k, 0, top)
first = arr(k, 0, top)
if kind == "zeros":
    # most weights are 0, also the last one
    rule = [x if rng.random() < 0.2 else 0 for x in rule]
    rule[0] = rng.randint(0, top)
elif kind == "maxval":
    rule, first = [998244352] * k, [998244352] * k
elif kind == "swing":
    # a[n] = -a[n-1] - ... : a short period with minus signs
    rule = [998244352] * k
if kind == "close":
    # corrections on days that follow each other
    start = rng.randint(k + 1, max(k + 1, d - m))
    days = [x for x in range(start, start + m) if x <= d]
elif kind == "ones":
    # gaps of the form 2^b - 1
    days, at = [], k
    for _ in range(m):
        at += 2 ** rng.randint(54, 56) - 1
        if at <= d:
            days.append(at)
elif kind == "early":
    days = [x for x in range(k + 1, k + m + 1) if x <= d]
else:
    days = sorted({rng.randint(k + 1, d) for _ in range(m)}) if d > k else []
if kind == "last" and days:
    days[-1] = d
print(k, len(days), d)
print(*rule)
print(*first)
for x in days:
    print(x, rng.randint(0, top) if kind != "maxval" else 998244352)
