import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def picks(n, size, how):
    if size == 0:
        return []
    if how == "all":
        out = [i % n + 1 for i in range(size)]
        rng.shuffle(out)
    elif how == "one":
        out = [rng.randint(1, n)] * size
    else:
        out = [rng.randint(1, n) for _ in range(size)]
    return out
if kind in ("small", "repeats", "full", "none"):
    R, C = rng.randint(1, 7), rng.randint(1, 7)
    if kind == "small":
        wet, dead = picks(R, rng.randint(0, 6), "any"), picks(C, rng.randint(0, 6), "any")
    elif kind == "repeats":
        wet = picks(min(R, 3), rng.randint(3, 9), "any")
        dead = picks(min(C, 3), rng.randint(3, 9), "any")
    elif kind == "full":
        wet, dead = picks(R, R + rng.randint(0, 3), "all"), picks(C, rng.randint(0, 5), "any")
        if rng.random() < 0.5:
            R, C, wet, dead = C, R, dead, wet
    else:
        wet, dead = [], picks(C, rng.randint(0, 5), "any")
        if rng.random() < 0.5:
            R, C, wet, dead = C, R, dead, wet
elif kind == "large":
    R, C = rng.randint(500000, 10**6), rng.randint(500000, 10**6)
    wet, dead = picks(R, 5 * 10**4, "any"), picks(C, 5 * 10**4, "any")
elif kind == "clumped":
    R, C = 10**6, 999983
    wet, dead = picks(50, 5 * 10**4, "any"), picks(70, 5 * 10**4, "any")
else:
    R, C = 10**6, 10**6
    wet, dead = picks(R, 3, "any"), picks(C, 5 * 10**4, "one")
print(R, C, len(wet), len(dead))
if wet:
    print(*wet)
if dead:
    print(*dead)
