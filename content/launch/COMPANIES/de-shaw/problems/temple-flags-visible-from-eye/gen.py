import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "flat":
    print(n, q)
    print(*[rng.randint(1, 9) for _ in range(n)])
    for _ in range(q):
        print(2, 1, 0)
    raise SystemExit
H = 100000 if n > 100 else (12 if kind != "equal" else 2)
if kind == "rise":
    h = [min(100000, i + 1) for i in range(n)]
elif kind == "fall":
    h = [max(1, H - i) if n <= 100 else 100000 - i for i in range(n)]
elif kind == "equal":
    h = [rng.randint(1, 2) for _ in range(n)]
elif kind == "saw":
    h = [(i % 7) * 2 + 1 if n <= 100 else i // 2 + 1 + (i % 2) * 3 for i in range(n)]
else:
    h = [rng.randint(1, H) for _ in range(n)]
print(n, q)
print(*h)
for k in range(q):
    upd = rng.random() < (0.5 if kind != "rise" else 0.1)
    if upd and k < q - 1:
        i = rng.randint(1, n)
        if kind == "rise":
            v = rng.choice([1, h[i - 1]])
        elif kind == "fall":
            i = rng.choice([1, n, i])
            v = rng.choice([1, H])
        else:
            v = rng.randint(1, H)
        print(1, i, v)
    else:
        l = 1 if kind in ("rise", "saw") and rng.random() < 0.8 else rng.randint(1, n)
        e = 0 if kind in ("rise", "fall") and rng.random() < 0.7 else rng.choice([0, rng.randint(0, H), h[rng.randrange(n)]])
        print(2, l, e)
