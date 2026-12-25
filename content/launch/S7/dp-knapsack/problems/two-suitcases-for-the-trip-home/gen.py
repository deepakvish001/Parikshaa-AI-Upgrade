"""Args: seed n A C maxweight
  or: seed mode n A C, where mode is
      exact    weights can fill both suitcases exactly, joy follows weight
      lopsided many gifts that only the larger suitcase can take
      allfit   every gift can be carried
      ratio    a light gift with a fine ratio spoils an exact fit
      fill     weights near a third and a half, filling one first hurts
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n, A_, C = A[1], A[2], A[3], A[4]
    gifts = []
    if mode == "exact":
        for size in (A_, C):
            cuts = sorted(rng.sample(range(1, size), 3))
            gifts += [(b - a, (b - a) * 10000) for a, b in zip([0] + cuts, cuts + [size])]
        for _ in range(n - len(gifts)):
            w = rng.randint(20, 100)
            gifts.append((w, w * 10000 - rng.randint(2000, 9000)))
    elif mode == "lopsided":
        small = min(A_, C)
        gifts = [(rng.randint(small + 1, 40), rng.randint(1, 10**6)) for _ in range(n)]
    elif mode == "allfit":
        gifts = [(rng.randint(1, max(1, (A_ + C) // (2 * n))), rng.randint(9 * 10**5, 10**6)) for _ in range(n)]
    elif mode == "ratio":
        half = A_ // 2
        gifts = [(half, 500000)] * 4 + [(1, 20000)] * (n - 4)
        gifts = gifts[:4] + [(half + 1, 505000)] * 2 + [(1, 9000)] * (n - 6)
    else:
        gifts = [(w, w * 1000) for w in (34, 34, 34, 49, 49)]
        gifts += [(rng.randint(30, 55), rng.randint(1000, 30000)) for _ in range(n - 5)]
    rng.shuffle(gifts)
    print(len(gifts), A_, C)
    for w, j in gifts:
        print(w, j)
    sys.exit()

n, A_, C, mw = A[1], A[2], A[3], A[4]
print(n, A_, C)
for _ in range(n):
    print(rng.randint(1, mw), rng.randint(1, 10**6 if n > 20 else 30))
