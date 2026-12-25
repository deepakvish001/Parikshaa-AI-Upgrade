import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
def rnd():
    a, b = rng.randint(1, n), rng.randint(1, n)
    return (min(a, b), max(a, b))
if kind == "random":
    s = [rnd() for _ in range(m)]
elif kind == "short":
    s = [(a, min(n, a + rng.randint(0, 1))) for a in (rng.randint(1, n) for _ in range(m))]
elif kind == "few":
    base = [rnd() for _ in range(rng.randint(1, 3))]
    s = [rng.choice(base) for _ in range(m)]
elif kind == "singles":
    s = [(i, i) for i in range(1, n + 1)][:m]
    while len(s) < m:
        s.append((1, n))
elif kind == "chain":
    s = [(1, i) for i in range(1, n + 1)][:m]
    while len(s) < m:
        s.append(rnd())
else:
    s = [(i, i) for i in range(1, n // 2 + 1)]
    while len(s) < m:
        s.append(rnd())
rng.shuffle(s) if kind in ("random", "short", "few", "chain") else None
lamps = [0] * n
if kind in ("singles", "chain") or rng.random() < 0.75:
    diff = [0] * (n + 1)
    for l, r in s:
        if rng.random() < 0.5:
            diff[l - 1] ^= 1
            diff[r] ^= 1
    on = 0
    for i in range(n):
        on ^= diff[i]
        lamps[i] = on
else:
    lamps = [rng.randint(0, 1) for _ in range(n)]
print(n, len(s))
print("".join(map(str, lamps)))
for l, r in s:
    print(l, r)
