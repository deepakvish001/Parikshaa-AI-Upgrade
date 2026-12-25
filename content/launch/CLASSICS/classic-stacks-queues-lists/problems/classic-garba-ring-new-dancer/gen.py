import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "equal":
    v = rng.randint(-3, 3)
    ring = [v] * n
    x = v + rng.choice([-1, 0, 1])
else:
    span = {"small": 4, "two": 1, "wide": 10**6, "late": 10**5, "largest": 4, "smallest": 4, "atmax": 3, "atmin": 3}[kind]
    ring = sorted(rng.randint(0 if kind == "two" else -span, span) for _ in range(n))
    x = rng.randint(-span - 1, span + 1) if span < 10**6 else rng.randint(-span, span)
    if kind in ("late", "largest"):
        x = ring[-1] + 1
    if kind == "smallest":
        x = ring[0] - 1
    if kind == "atmax":
        x = ring[-1]
    if kind == "atmin":
        x = ring[0]
turn = 0 if kind == "late" else rng.randrange(n)
ring = ring[turn:] + ring[:turn]
label = rng.sample(range(1, n + 1), n)
val = [0] * n
after = [0] * n
for i in range(n):
    val[label[i] - 1] = ring[i]
    after[label[i] - 1] = label[(i + 1) % n]
print(n, label[0], x)
print(*val)
print(*after)
