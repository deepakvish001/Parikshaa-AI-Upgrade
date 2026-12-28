import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, S, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    s = S if kind == "full" else rng.randint(1, S)
    k = m if kind == "full" else rng.randint(1, m)
    big = 1000 if kind == "full" else 9
    rows = [rng.randint(1, big) for _ in range(k)]
    setup = [rng.randint(0, 5) for _ in range(s)]
    fwd = [rng.randint(1, big) for _ in range(s)]
    bwd = [rng.randint(1, big) for _ in range(s)]
    belt = [rng.randint(0, 20) for _ in range(s)]
    if kind == "even":
        rows = [rows[0]] * k
    if kind == "onebig":
        rows = [1] * k
        rows[rng.randrange(k)] = 1000
    if kind == "slowbelt":
        belt = [rng.randint(100, 1000000) for _ in range(s)]
    if kind == "setup":
        setup = [rng.randint(50, 1000000) for _ in range(s)]
    if kind == "fall":
        fwd.sort(reverse=True)
        bwd.sort()
    belt[-1] = 0
    out.append("%d %d" % (s, k))
    out += [" ".join(map(str, v)) for v in (rows, setup, fwd, bwd, belt)]
print("\n".join(out))
