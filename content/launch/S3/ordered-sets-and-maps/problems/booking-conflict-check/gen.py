# Args: seed n mode. Prints one test: n requests "l r" with 0 <= l < r <= 10^9.
# Modes:
#   random - any start, lengths from 1 to 10^5, so some clash and many do not
#   small  - times 0..30, lengths 1..6, so every kind of clash happens (the brute checks these)
#   touch  - blocks on a grid of 10: bookings often meet exactly at an end
#   fill   - the range cut into n pieces in random order: every request is accepted
#   nest   - long bookings first, then short requests inside them and around them
#   before - requests that start inside an earlier booking (only the one before can clash)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**9
reqs = []
if mode == "fill":
    cuts = sorted(rng.sample(range(1, M), n - 1))
    edges = [0] + cuts + [M]
    reqs = [(edges[i], edges[i + 1]) for i in range(n)]
    rng.shuffle(reqs)
elif mode == "touch":
    for _ in range(n):
        a = rng.randint(0, 99)
        reqs.append((a * 10, min(1000, (a + rng.randint(1, 3)) * 10)))
elif mode == "small":
    for _ in range(n):
        a = rng.randint(0, 29)
        reqs.append((a, min(30, a + rng.randint(1, 6))))
elif mode == "nest":
    big = max(1, n // 20)
    for _ in range(big):
        a = rng.randint(0, M - 10**7)
        reqs.append((a, a + rng.randint(10**6, 10**7)))
    for _ in range(n - big):
        a, b = rng.choice(reqs[:big])
        x = rng.randint(max(0, a - 1000), min(M - 1, b + 1000))
        reqs.append((x, min(M, x + rng.randint(1, 3000))))
elif mode == "before":
    step = M // max(1, n)
    for i in range(n // 2):
        a = i * step
        reqs.append((a, a + step // 2))
    rng.shuffle(reqs)
    for _ in range(n - n // 2):
        a, b = rng.choice(reqs[: n // 2]) if n // 2 else (0, 1)
        x = rng.randint(a, max(a, b - 1))
        reqs.append((x, min(M, max(x + 1, b + rng.randint(-5, step)))))
else:
    for _ in range(n):
        a = rng.randint(0, M - 1)
        reqs.append((a, min(M, a + rng.randint(1, 10**5))))
print(n)
print("\n".join(f"{l} {r}" for l, r in reqs))
