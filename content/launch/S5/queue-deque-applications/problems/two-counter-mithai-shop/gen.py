# Args: seed n [mode]. Prints one test: n customers with arrival time a (non-decreasing) and packing time s.
# Modes: random (default), tie (many arrivals exactly at a finish time), big (s up to 10^9, times pass 2^31),
#        burst (everyone arrives at the same moment), sparse (long gaps, the shop is often empty).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
lines = [str(n)]
a = rng.randint(0, 5)
pending = []  # finish times seen so far (for the tie mode), simulated like the reference
qa, qb = [], []
for i in range(n):
    if mode == "random":
        a += rng.randint(0, 6)
        s = rng.randint(1, 10)
    elif mode == "tie":
        cand = [f for f in qa + qb if f >= a]
        if cand and rng.random() < 0.7:
            a = rng.choice(cand)
        else:
            a += rng.randint(0, 3)
        s = rng.randint(1, 6)
    elif mode == "big":
        a = min(10**9, a + rng.randint(0, 10**7))
        s = rng.randint(5 * 10**8, 10**9)
    elif mode == "burst":
        a = 7
        s = rng.randint(1, 10**9)
    else:  # sparse
        a = min(10**9, a + rng.randint(0, 40))
        s = rng.randint(1, 15)
    if mode == "tie":
        # simulate the shop to know the finish times (used only to pick tie arrivals)
        qa = [f for f in qa if f > a]
        qb = [f for f in qb if f > a]
        q = qa if len(qa) <= len(qb) else qb
        q.append((max(a, q[-1]) if q else a) + s)
    lines.append(f"{a} {s}")
print("\n".join(lines))
