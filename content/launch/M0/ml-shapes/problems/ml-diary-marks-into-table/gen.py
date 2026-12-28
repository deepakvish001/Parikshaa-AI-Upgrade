import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, big, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    s, c = rng.randint(1, big), rng.randint(1, big)
    if kind == "square":
        c = s
    elif kind == "one":
        s, c = rng.choice([(1, c), (s, 1)])
    elif kind == "class":
        s, c = 6, big
    elif kind == "tall":
        s, c = big, 6
    out.append("%d %d" % (s * c, s))
    out.append(" ".join(str(rng.randint(0, 100)) for _ in range(s * c)))
print("\n".join(out))
