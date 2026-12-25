import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "dark":
    lamps = "1" * n
elif kind == "clear":
    lamps = "0" * n
elif kind == "alt":
    lamps = "".join("10"[i % 2] for i in range(n))
elif kind == "blocks":
    out = []
    while len(out) < n:
        out += [str(len(out) % 2)] * rng.randint(1, max(2, n // 20))
    lamps = "".join(out[:n])
else:
    lamps = "".join(rng.choice("01") for _ in range(n))
print(n, q)
print(lamps)
big = n > 1000
for k in range(q):
    last = k == q - 1
    if kind == "flips":
        change = rng.random() < 0.9 and not last
    else:
        change = rng.random() < (0.5 if not big else 0.4) and not last
    if kind == "wide":
        if k % 50 == 0 and not last:
            print(1, rng.randint(1, n))
        else:
            print(2, rng.randint(1, 5), n - rng.randint(0, 4))
        continue
    if change:
        print(1, rng.randint(1, n))
    elif big and kind in ("dark", "alt"):
        print(2, rng.randint(1, 10), n - rng.randint(0, 9))
    else:
        l, r = sorted([rng.randint(1, n), rng.randint(1, n)])
        if kind == "single":
            r = l
        print(2, l, r)
