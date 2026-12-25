import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "small":
    xs = [rng.randint(1, n) for _ in range(q)]
elif kind == "all":
    xs = [i % n + 1 for i in range(q)]
    rng.shuffle(xs)
elif kind == "top":
    xs = [rng.randint(1, min(n, 20)) for _ in range(q)]
elif kind == "bottom":
    xs = [n - rng.randint(0, min(n - 1, 50)) for _ in range(q)]
elif kind == "path":
    # the people on the way from the last person to person 1, and their siblings
    way = []
    v = n
    while v:
        way += [v, v ^ 1 if v > 1 else 1]
        v //= 2
    way = [w for w in way if 1 <= w <= n]
    xs = [rng.choice(way) for _ in range(q)]
elif kind == "ones":
    xs = [1] * q
else:
    xs = [rng.randint(1, max(1, n >> rng.randint(0, n.bit_length() - 1))) for _ in range(q)]
print(n, q)
for x in xs:
    print(x)
