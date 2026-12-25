"""Args: seed n B maxprice maxstars
  or: seed mode n B, where mode is
      trap   the best ratio add-on blocks two that fill the budget exactly
      exact  a hidden set costs exactly B, one paisa decides
      allfit every add-on fits together, so the answer is the sum of stars
      huge   every price is close to B, so sums of prices pass 32 bits
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n, B = A[1], A[2], A[3]
    if mode == "trap":
        half = B // 2
        items = [(half + 1, 100), (half, 90), (B - half, 90)]
        items += [(rng.randint(half + 2, B), rng.randint(1, 40)) for _ in range(n - 3)]
    elif mode == "exact":
        k = 10
        cuts = sorted(rng.sample(range(1, B), k - 1))
        items = [(b - a, 100) for a, b in zip([0] + cuts, cuts + [B])]
        for _ in range(n - k):
            p = rng.randint(B // 8, B // 2)
            items.append((p, max(1, min(100, p * 200 // B))))
    elif mode == "allfit":
        items = [(rng.randint(1, B // n), rng.randint(90, 100)) for _ in range(n)]
    else:
        items = [(rng.randint(B - B // 100, B), rng.randint(1, 100)) for _ in range(n)]
    rng.shuffle(items)
    print(n, B)
    for p, s in items:
        print(p, s)
    sys.exit()

n, B, mp, ms = A[1], A[2], A[3], A[4]
print(n, B)
for _ in range(n):
    print(rng.randint(max(1, mp // 4), mp), rng.randint(1, ms))
