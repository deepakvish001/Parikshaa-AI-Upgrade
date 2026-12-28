import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, side, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        h, w = side, 170000 // t // side
    else:
        h, w = rng.randint(1, side), rng.randint(1, side + 2)
    k = 20 if kind == "full" else rng.randint(1, 6)
    ignore = rng.choice([-1, k, 255, rng.randint(k, 255)])
    used = [c for c in range(k) if rng.random() < 0.6] or [k - 1]
    hide = {"cloud": 0.6, "clear": 0.0}.get(kind, 0.15)
    truth, guess = [], []
    for _ in range(h):
        a = [rng.choice(used) for _ in range(w)]
        b = [x if rng.random() < 0.7 else rng.randrange(k) for x in a]
        if kind == "miss":
            b = [(x + 1) % k for x in a]
        a = [ignore if rng.random() < hide else x for x in a]
        if kind == "cloud":
            b = [rng.randrange(k) if x == ignore else y for x, y in zip(a, b)]
        truth.append(" ".join(map(str, a)))
        guess.append(" ".join(map(str, b)))
    out.append("%d %d %d %d" % (h, w, k, ignore))
    out += truth + guess
print("\n".join(out))
