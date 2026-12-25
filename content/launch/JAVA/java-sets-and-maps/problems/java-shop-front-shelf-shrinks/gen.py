import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
def name(i):
    return "s%05d" % i
if kind in ("lastuse", "lastplace"):
    n = q // 2
    print(q, 100000, 1)
    for i in range(n):
        print("place", 1, name(i), 5)
    for t in range(q - n):
        x = name(n - 50 + t % 50)
        if t == q - n - 1:
            print("resize 1 %d" % (n // 2))
        elif kind == "lastuse":
            print("use", 1, x)
        else:
            print("place", 1, x, rng.randint(1, 9))
else:
    m = {"few": 3, "large": 3000}.get(kind, 7)
    hi = {"large": 2500, "one": 1}.get(kind, 4)
    print(q, rng.randint(1, hi), rng.randint(1, hi))
    for _ in range(q):
        r = rng.randint(1, 100)
        s = rng.randint(1, 2)
        x = name(rng.randrange(m))
        if r <= 50:
            print("place", s, x, rng.randint(1, 100000))
        elif r <= 75:
            print("use", s, x)
        elif r <= (92 if kind == "resize" else 77 if kind == "large" else 85):
            print("resize", s, rng.randint(1000 if kind == "large" else 1, hi + 1))
        else:
            print("count", s)
