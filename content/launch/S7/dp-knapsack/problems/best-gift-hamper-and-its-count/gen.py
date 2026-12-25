import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, B, mp, mc = A[1], A[2], A[3], A[4]
print(n, B)
# Args: seed n B maxPrice maxCharm [mode]. Modes: twins (all items look the same, so the
# count is huge), worth (charm equals price, so many sets tie), fits (every item fits in
# the budget together), pairs (charm is price or twice the price).
mode = A[5] if len(A) > 5 else "random"
same = (rng.randint(mp // 2 + 1, mp), rng.randint(1, mc))
for _ in range(n):
    p, c = rng.randint(1, mp), rng.randint(1, mc)
    if mode == "twins":
        p, c = same
    elif mode == "worth":
        c = p
    elif mode == "fits":
        p = rng.randint(1, B // n)
    elif mode == "pairs":
        c = p * rng.randint(1, 2)
    print(p, c)
