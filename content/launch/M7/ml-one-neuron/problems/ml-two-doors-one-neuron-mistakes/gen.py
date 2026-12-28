import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    yes = [rng.randint(0, top) for _ in range(4)]
    no = [rng.randint(0, top) for _ in range(4)]
    if kind == "cross":
        want = rng.choice([[0, 1, 1, 0], [1, 0, 0, 1]])
        for i in range(4):
            lo, hi = sorted((yes[i], no[i]))
            yes[i], no[i] = (hi, lo) if want[i] else (lo, hi)
    out += [" ".join(map(str, yes)), " ".join(map(str, no))]
print("\n".join(out))
