import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, kind = A[1], A[2]
T = 10**5
if m > 1000:
    N = 10**5
    half = m // 2
else:
    N = rng.randint(1, 12)
    T = max(m, 8)
    half = rng.randint(0, m) if kind == "random" else m // 2
if kind == "one_door":
    half = m
ft = rng.sample(range(T + 1), half)
bt = rng.sample(range(T + 1), m - half)
lines = []
for door, times in (("F", ft), ("B", bt)):
    for t in times:
        a = rng.randint(1, N)
        if kind == "all_meet":
            a = N if door == "F" else 1
        elif kind == "none":
            a = rng.randint(1, max(1, N // 3)) if door == "F" else rng.randint(N - N // 3, N)
        elif kind == "edges":
            a = rng.choice([1, N, (N + 1) // 2])
        lines.append((door, t, max(1, a)))
if kind == "all_meet" and m > 1000:
    low = sorted(rng.sample(range(30000), half))
    high = sorted(rng.sample(range(30000), m - half))
    lines = [("F", t, N) for t in low] + [("B", t, 1) for t in high]
if kind == "same_clock":
    lines = [("F", i, rng.randint(1, N)) for i in range(half)] + [("B", i, rng.randint(1, N)) for i in range(m - half)]
rng.shuffle(lines)
print(len(lines), N)
for d, t, a in lines:
    print(d, t, a)
