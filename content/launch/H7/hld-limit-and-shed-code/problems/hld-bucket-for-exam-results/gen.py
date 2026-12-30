import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, size, tokens, seconds, users, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out, now = [], 0
for _ in range(n):
    if kind == "often":
        now += rng.choice([0, 1, 1, 1, 2])
    elif kind == "gaps":
        now += rng.choice([0, 0, 1, 2, 3, size * seconds // tokens + 1 if rng.random() < 0.3 else 1])
    else:
        now += rng.randint(0, max(1, 2 * seconds // tokens))
    now = min(now, 10**6)
    cost = rng.randint(1, size) if rng.random() < 0.25 else rng.randint(1, max(1, size // 4))
    out.append(f"ask {now} u{rng.randint(1, users)} {cost}")
print(n + 1)
print(size, tokens, seconds)
print("\n".join(out))
