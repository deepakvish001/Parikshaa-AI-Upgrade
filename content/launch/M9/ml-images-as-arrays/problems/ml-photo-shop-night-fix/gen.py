import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    c = rng.choice([1, 3])
    if kind == "full":
        c = 1
        h = rng.choice([100, 160, 200])
        w = size // h
    else:
        h, w = rng.randint(1, size), rng.randint(1, size)
    lo, hi = 0, 255
    bright, contrast, gamma = rng.randint(0, 200), rng.randint(0, 300) / 100, rng.randint(20, 500) / 100
    if kind == "calm":
        lo, hi, bright, contrast, gamma = 60, 180, rng.randint(0, 40), rng.randint(50, 130) / 100, rng.randint(50, 200) / 100
    elif kind == "lights":
        lo, bright, contrast = 180, rng.randint(80, 200), rng.randint(10, 70) / 100
    elif kind == "dark":
        hi, bright, contrast = 60, rng.randint(0, 30), rng.randint(150, 300) / 100
        gamma = rng.choice([gamma, 2.0, 0.5])
    elif kind == "only":
        bright, contrast, gamma = rng.choice([(rng.randint(1, 90), 1, 1), (0, contrast, 1), (0, 1, gamma)])
    out.append("%d %d %d" % (h, w, c))
    out.append("%d %.2f %.2f" % (bright, contrast, gamma))
    for _ in range(h):
        out.append(" ".join(str(rng.randint(lo, hi)) for _ in range(w * c)))
print("\n".join(out))
