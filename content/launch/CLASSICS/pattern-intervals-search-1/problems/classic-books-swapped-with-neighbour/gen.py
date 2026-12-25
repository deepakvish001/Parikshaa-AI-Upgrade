import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 3 * n + 3 if n < 100 else 10**6
codes = sorted(rng.sample(range(1, top + 1), n))
have = set(codes)
i = 0 if kind not in ("odd",) else 1
while i + 1 < n:
    if kind in ("all", "odd", "ends", "miss") or (kind == "some" and rng.random() < 0.5):
        codes[i], codes[i + 1] = codes[i + 1], codes[i]
        i += 2
    else:
        i += 1
absent = [x for x in (rng.randint(1, top) for _ in range(3 * q + 10)) if x not in have] or [top + 0]
asked = []
for j in range(q):
    if kind == "miss":
        asked.append(rng.choice(absent) if j % 4 else rng.choice(codes))
    elif kind == "ends":
        asked.append(codes[rng.choice([0, 1, n - 1, n - 2]) % n])
    elif rng.random() < 0.15:
        asked.append(rng.choice(absent))
    else:
        asked.append(codes[rng.randrange(n)])
print(n, q)
print(*codes)
print(*asked)
