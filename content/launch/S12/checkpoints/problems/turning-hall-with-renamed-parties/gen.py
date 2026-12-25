import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, c, kind = A[1], A[2], A[3], A[4]
if kind == "power":
    n = 2 ** max(2, n.bit_length() - 1)
if kind == "smooth" and n > 1000:
    n = 98280
divs = [d for d in range(1, n + 1) if n % d == 0]
if kind == "prime":
    base_len = n
else:
    base_len = rng.choice(divs[:-1] or divs)
    if kind in ("power", "smooth"):
        base_len = divs[rng.randrange(0, max(1, len(divs) // 2))]
if kind == "ramp":
    base_len = max(d for d in divs if d <= max(1, n // 4))
reps = n // base_len
steps = [t for t in range(c) if (t * reps) % c == 0]
t = rng.choice(steps[1:] or steps)
if kind == "exact":
    t = 0
block = [rng.randrange(c) for _ in range(base_len)]
if kind == "flat":
    block = [0] * base_len
s = [(block[i % base_len] + t * (i // base_len)) % c for i in range(n)]
print(n, q, c)
print(*s)
pending = []
if kind == "ramp":
    good = [v for v in range(1, c) if (v * reps) % c == 0]
    queue = []
    for k in range(q):
        if not queue:
            v = rng.choice(good or [1])
            queue = [(j * base_len + 1, n, v) for j in range(1, max(2, reps))]
            queue.reverse()
        l, r, v = queue.pop()
        print(min(l, n), r, v)
    sys.exit()
for k in range(q):
    if pending and rng.random() < 0.55:
        l, r, v = pending.pop()
        print(l, r, c - v)
        continue
    mode = rng.randrange(6)
    l = rng.randrange(1, n + 1)
    r = rng.randrange(1, n + 1)
    if mode == 0:
        r = l
    if mode == 1:
        r = l - 1 if l > 1 else n
    v = rng.randrange(1, c)
    if mode == 2 and base_len < n:
        ln = rng.randrange(1, base_len + 1)
        start = rng.randrange(base_len)
        shift = rng.randrange(n // base_len)
        l = start + shift * base_len + 1
        r = (l - 1 + ln - 1) % n + 1
    print(l, r, v)
    pending.append((l, r, v))
