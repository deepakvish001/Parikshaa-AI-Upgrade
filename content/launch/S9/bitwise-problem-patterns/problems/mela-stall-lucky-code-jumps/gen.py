import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = A[2]
top = 10**18
print(q)
for i in range(q):
    s = rng.randint(0, 3)
    l = rng.randint(0, 30)
    r = l + rng.randint(0, 60)
    if kind == "one":
        r = l + rng.randint(0, (1 << s) - 1)
    elif kind == "zero":
        l, r = 0, rng.randint(0, 80)
    elif kind == "s0":
        s = 0
    elif kind == "exact":
        l = rng.randint(0, 9)
        r = l + rng.randint(0, 9) * (1 << s)
    elif kind == "far":
        s = rng.randint(50, 59)
        l = rng.randint(0, top // 2)
        r = min(top, l + rng.randint(0, 40) * (1 << s) + rng.randint(-1, 1) if rng.random() < 0.8 else l)
        r = max(l, r)
    elif kind == "mid":
        s = rng.randint(28, 36)
        l = rng.randint(0, 1 << 40)
        r = l + rng.randint(0, 30) * (1 << s) + rng.randint(0, 5)
    elif kind == "big":
        s = rng.choice([0, 0, 1, rng.randint(0, 59)])
        l = rng.randint(0, 1000) if i % 2 else rng.randint(0, top)
        r = top - rng.randint(0, 1000)
        l = min(l, r)
    elif kind == "full":
        s = i % 60
        l = 0 if i % 3 == 0 else rng.randint(0, 3)
        r = top
    elif kind == "narrow":
        s = rng.randint(0, 59)
        l = rng.randint(top // 2, top - 100)
        r = l + rng.randint(0, 80)
    print(l, r, s)
