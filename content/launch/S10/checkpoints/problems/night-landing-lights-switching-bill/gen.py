import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, d, w, kind = A[1], A[2], A[3], A[4]
def clock(m):
    return "%02d:%02d" % ((18 + m // 60) % 24, m % 60)
if kind == "random":
    s = [rng.randrange(720) for _ in range(n)]
elif kind == "midnight":
    s = [rng.randrange(max(0, 360 - 2 * d), min(720, 360 + 2 * d + 1)) for _ in range(n)]
elif kind == "same":
    base = [rng.randrange(720) for _ in range(rng.randint(1, 3))]
    s = [rng.choice(base) for _ in range(n)]
elif kind == "tie":
    step = max(1, min(719, d + w + rng.randint(-1, 1)))
    s = [(i * step) % 720 for i in range(n)]
    rng.shuffle(s)
elif kind == "packed":
    step = max(1, min(719, rng.randint(1, d + 1)))
    s = [(i * step) % 720 for i in range(n)]
    rng.shuffle(s)
else:
    s = [rng.choice([0, 1, 359, 360, 361, 718, 719]) for _ in range(n)]
print(n, d, w)
print(" ".join(clock(m) for m in s))
