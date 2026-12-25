import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

cap, q, kind = A[1], A[2], A[3]
print(cap, q)
for _ in range(q):
    c = rng.choice(["set", "pour", "free", "fake"] if kind != "pour" else ["pour", "pour", "pour", "fake"])
    if kind == "wild":
        v = rng.choice([-2000000, 2000000, 0, cap, -cap, cap + 1, -1])
    elif kind == "same":
        v = rng.choice([0, cap])
    else:
        v = rng.randint(-cap, 2 * cap) if kind != "pour" else rng.randint(-cap // 3 - 1, cap // 3 + 1)
    v = max(-2000000, min(2000000, v))
    print(c, v)
