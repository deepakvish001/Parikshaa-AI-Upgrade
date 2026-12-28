import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, L, most, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "fullbelt", "wide")
    n = L if full else rng.randint(1, L)
    k = most if full else rng.randint(1, most)
    top = 1000 if full else rng.choice([4, 12, 40])
    time = [rng.randint(1, top) for _ in range(n)]
    memory = [rng.randint(1, 10) for _ in range(n)]
    belt = [rng.randint(0, max(1, top // 4)) for _ in range(n)]
    if kind == "twice":
        half = [rng.randint(1, top) for _ in range(n)]
        belt = [rng.choice([0, 0, top, top // 2]) for _ in range(n)]
        time = half
    if kind == "fullbelt":
        belt = [rng.choice([0, 200, 1000]) for _ in range(n)]
    if kind == "flat":
        time = [time[0]] * n
        belt = [belt[0]] * n
    limit = 1000000
    if kind == "tight":
        limit = rng.randint(max(memory) - (1 if rng.random() < 0.1 else 0), max(memory) * 2)
    elif full:
        limit = sum(memory) // (20 if kind != "wide" else 1)
    elif rng.random() < 0.3:
        limit = rng.randint(max(memory), sum(memory))
    limit = max(1, limit)
    belt[-1] = 0
    out.append("%d %d %d %d" % (n, limit, k, q))
    out += [" ".join(map(str, v)) for v in (time, memory, belt)]
    out.append(" ".join(str(round(10 ** rng.uniform(0, 6 if full else 2.5))) for _ in range(q)))
print("\n".join(out))
