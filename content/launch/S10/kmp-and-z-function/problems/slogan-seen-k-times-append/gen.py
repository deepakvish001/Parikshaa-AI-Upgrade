import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, kind = A[1], A[2], A[3], A[4]
def rand(size, letters="ab"):
    return "".join(rng.choice(letters) for _ in range(size))
if kind == "rand":
    t, p = rand(n), rand(m)
elif kind == "same":
    t, p = "a" * n, "a" * m
elif kind == "per":
    block = rand(rng.randint(1, max(1, min(3, m))))
    p = (block * m)[:m]
    t = (block * n)[:n]
elif kind == "border":
    side = rand(rng.randint(1, max(1, m // 2)))
    p = (side + rand(max(0, m - 2 * len(side))) + side)[:m]
    t = (rand(n) + p[:rng.randint(0, len(p))])[-n:]
elif kind == "tail":
    p = rand(m)
    t = (rand(n) + p)[-n:]
elif kind == "free":
    p = "a" + "b" * (m - 1)
    t = "c" * n
else:
    p = "a" * (m // 2) + "b" + "a" * (m - m // 2 - 1)
    t = (rand(n) + p)[-n:]
print(k)
print(t)
print(p)
