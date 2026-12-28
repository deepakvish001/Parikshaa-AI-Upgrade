import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, top, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "far")
    a = n if full else rng.randint(1, n)
    g = top if full else rng.randint(2, top)
    k = 6 if full else rng.randint(1, 4)
    if kind == "row":
        first = rng.randint(1, 500)
        roll = list(range(first, first + a))
        rng.shuffle(roll)
    elif kind == "far":
        roll = rng.sample(range(1, 10 ** 9), a)
    else:
        roll = rng.sample(range(1, max(4 * a, 20) if not full else 10 ** 9), a)
    p = rng.randint(2, g)
    desk = [rng.randrange(k) for _ in range(p)]
    noise = {"mix": 0.3, "row": 0.1, "full": 0.4, "far": 0.9, "lone": 0.0}[kind]
    wing = [rng.randrange(k) if rng.random() < noise else desk[r % p] for r in roll]
    if kind == "lone":
        wing = [0 if rng.random() < 0.7 else rng.randrange(k) for _ in roll]
    out += ["%d %d" % (a, g), " ".join(map(str, roll)), " ".join(map(str, wing))]
print("\n".join(out))
