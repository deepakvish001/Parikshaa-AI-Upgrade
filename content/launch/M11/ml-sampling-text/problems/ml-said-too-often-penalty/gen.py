import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (n, m) if kind == "full" else (rng.randint(1, n), rng.randint(0, m))
    if kind == "small":
        s = [rng.choice([-1, -0.5, 0, 0, 0.5, 1]) for _ in range(a)]
    elif kind == "neg":
        s = [-rng.randint(1, 100000) / 1000 for _ in range(a)]
    elif kind == "pos":
        s = [rng.randint(1, 20000) / 1000 for _ in range(a)]
    else:
        s = [rng.randint(-100000, 100000) / 1000 for _ in range(a)]
    few = [rng.randrange(a) for _ in range(max(1, a // 4))]
    said = [rng.choice(few) if rng.random() < 0.6 else rng.randrange(a) for _ in range(b)]
    push = rng.choice([1, 1.1, 1.3, 2, 3, rng.randint(100, 300) / 100])
    often, once = rng.choice([0, rng.randint(0, 200) / 100]), rng.choice([0, rng.randint(0, 200) / 100])
    if kind in ("neg", "pos"):
        push = max(push, 1.2)
    out += ["%d %.2f %.2f %.2f" % (a, push, often, once), " ".join("%.3f" % x for x in s), " ".join(map(str, [b] + said))]
print("\n".join(out))
