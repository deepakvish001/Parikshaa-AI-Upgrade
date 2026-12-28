import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    kk = k if kind == "full" else rng.randint(1, k)
    mm = m if kind == "full" else rng.randint(1, m)
    if kind == "full":
        counts = [rng.randint(0, 1000000) for _ in range(kk)]
    elif kind == "holes":
        counts = [rng.choice([0, 0, rng.randint(1, 9)]) for _ in range(kk)]
    elif kind == "pure":
        counts = [0] * kk
        counts[rng.randrange(kk)] = rng.randint(1, 1000000)
    elif kind == "skew":
        counts = [rng.choice([1, 1000000]) for _ in range(kk)]
    else:
        counts = [rng.randint(1, 20) for _ in range(kk)]
    if sum(counts) == 0:
        counts[rng.randrange(kk)] = 1
    if kind == "pure":
        same = rng.randint(0, 100000) / 100
        amounts = [same] * mm
    else:
        amounts = [rng.randint(0, 100000) / 100 for _ in range(mm)]
    out += ["%d %d" % (kk, mm), " ".join(map(str, counts)), " ".join("%.2f" % a for a in amounts)]
print("\n".join(out))
