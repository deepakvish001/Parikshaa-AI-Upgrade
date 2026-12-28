import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    c, h, w = rng.choice([1, 3, 4]), rng.randint(1, size), rng.randint(1, size)
    if kind == "big":
        c, h, w = rng.randint(1, 1024), rng.randint(1200, 2048), rng.randint(1200, 2048)
    q = 40 if kind == "big" else rng.randint(1, 9)
    now, out = (c, h, w), []
    print(c, h, w, q)
    for j in range(q):
        slip = rng.random() < (0.12 if kind != "big" else 0.01)
        late = j >= q - rng.randint(1, 4)
        if len(now) == 3 and not late:
            c, h, w = now
            k, s, p = rng.randint(1, 5), rng.randint(1, 3), rng.randint(0, 2)
            if kind == "tight":
                k = max(1, min(11, min(h, w) + 2 * p + rng.randint(-2, 1)))
            if kind == "big":
                s = rng.choice([1, 1, 1, 1, 1, 1, 1, 2])
            if rng.random() < 0.6:
                new = rng.randint(1, 1024 if kind == "big" else 9)
                print("conv", c + (rng.choice([1, 2]) if slip and c < 1000 else 0), new, k, s, p)
            else:
                new, p = c, 0
                print("pool", k, s)
            a, b = h + 2 * p - k, w + 2 * p - k
            now = (new, max(0, a) // s + 1, max(0, b) // s + 1)
        elif len(now) == 3 and not (kind == "flat" and rng.random() < 0.5):
            print("flatten")
            now = (now[0] * now[1] * now[2],)
        else:
            total = 1
            for v in now:
                total *= v
            if len(now) == 1 and slip and rng.random() < 0.4:
                print(rng.choice(["flatten", "pool 1 1", "conv 1 1 1 1 0"]))
                continue
            new = rng.randint(1, 30)
            print("dense", total + (1 if slip else 0), new)
            now = (new,)
