import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]
offers = []
lo, hi = [0] * t, [0] * t
def span(longest):
    l = rng.randrange(1, t + 1)
    return l, min(t, l + rng.randrange(0, longest))
def cover(chosen):
    on = [0] * t
    for l, r, c in chosen:
        for x in range(l - 1, r):
            on[x] += 1
    return on
if kind in ("feasible", "tight", "cheap"):
    longest = max(1, t // 2) if kind != "cheap" else t
    for i in range(n):
        l, r = span(longest)
        offers.append((l, r, rng.randrange(1, 4) if kind == "cheap" else rng.randrange(1, 1000001)))
    on = cover([o for o in offers if rng.random() < 0.5])
    for x in range(t):
        slack = 0 if kind == "tight" else rng.randrange(0, 3)
        lo[x] = max(0, on[x] - slack)
        hi[x] = min(600, on[x] + (0 if kind == "tight" else rng.randrange(0, 3)))
elif kind == "random":
    for i in range(n):
        l, r = span(t)
        offers.append((l, r, rng.randrange(1, 20)))
    for x in range(t):
        lo[x] = rng.randrange(0, 3)
        hi[x] = lo[x] + rng.randrange(0, 3)
elif kind == "open":
    for i in range(n):
        l, r = span(max(1, t // 4))
        offers.append((l, r, (r - l + 1) * 1000 + rng.randrange(0, 2000)))
    on = cover(offers)
    for x in range(t):
        lo[x] = on[x] // 2
        hi[x] = 600
elif kind == "full":
    for i in range(n):
        x = i % t + 1
        offers.append((x, x, 1000000))
    on = cover(offers)
    lo, hi = on[:], on[:]
elif kind == "empty":
    for i in range(n):
        l, r = span(t)
        offers.append((l, r, rng.randrange(1, 100)))
    hi = [rng.randrange(0, 4) for _ in range(t)]
else:
    for i in range(n):
        l, r = span(max(1, t // 3))
        offers.append((l, r, (r - l + 1) * (r - l + 1) + rng.randrange(0, 50)))
    on = cover(offers)
    for x in range(t):
        lo[x] = on[x] // 3 if x % 2 else on[x] // 2
        hi[x] = max(lo[x], on[x] // 2 + 1)
print(t, len(offers))
print(*lo)
print(*hi)
for o in offers:
    print(*o)
