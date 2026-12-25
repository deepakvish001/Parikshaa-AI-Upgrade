import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, q = A[1], A[2]
rich = [963761198400, 200560490130, 10**12, 999999999989, 2**39, 999966000289]
if kind == "small":
    n = rng.randint(1, 60)
elif kind == "comp":
    n = rng.choice([30, 36, 64, 210, 180, 97])
else:
    n = rich[A[3]]
divs = []
d = 1
while d * d <= n:
    if n % d == 0:
        divs.append(d)
        if d * d != n:
            divs.append(n // d)
    d += 1
divs.sort()
ops = []
for t in range(q):
    if kind in ("small", "comp", "mixed"):
        pour = rng.random() < 0.5 and t < q - 1
    else:
        pour = t < q // 2
    if pour:
        if kind == "heavy":
            g = divs[t % len(divs)]
        else:
            g = rng.choice(divs)
        v = 10**9 - rng.randint(0, 5) if kind in ("heavy", "deep") else rng.randint(1, 10)
        if kind == "deep":
            g = divs[rng.randrange(min(40, len(divs)))]
        ops.append(f"1 {g} {v}")
    else:
        r = rng.randint(1, n)
        if rng.random() < 0.3 or kind in ("heavy", "deep"):
            r = n - rng.randint(0, min(5, n - 1))
        ops.append(f"2 {r}")
print(n, len(ops))
print(*ops, sep="\n")
