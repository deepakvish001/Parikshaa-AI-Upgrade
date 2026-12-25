import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "tight":
    place = list(range(1, n + 1))
elif kind == "ends":
    half = n // 2
    place = list(range(1, half + 1)) + list(range(10**6 - (n - half) + 1, 10**6 + 1))
elif n <= 100 and kind != "big":
    place = sorted(rng.sample(range(1, 200), n))
else:
    place = sorted(rng.sample(range(1, 10**6 + 1), n))
def val():
    if kind == "zero":
        return rng.choice((0, 0, 0, 1))
    if kind == "same":
        return 1
    if kind in ("big", "ends"):
        return 10**4
    if kind == "tight":
        return rng.randint(0, 2)
    return rng.randint(0, 9)
print(n, q)
print(*place)
print(*[val() for _ in range(n)])
for k in range(q):
    if rng.random() < 0.35 and k < q - 1:
        print(1, rng.randint(1, n), val())
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
        if rng.random() < 0.3 or kind in ("big", "ends") or n > 1000 and rng.random() < 0.7:
            l = rng.randint(1, max(1, n // 100))
            r = n - rng.randint(0, max(0, n // 100 - 1))
        print(2, l, r)
