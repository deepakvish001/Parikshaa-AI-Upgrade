import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, q, kind = A[0], A[1], A[2], A[3]
if kind == "ones":
    row = "1" * n
elif kind == "single":
    spots = {rng.randrange(n) for _ in range(3)}
    row = "".join("1" if i in spots else "0" for i in range(n))
elif kind == "period":
    word = "".join(rng.choice("01") for _ in range(rng.choice([2, 3, 5, 16])))
    row = (word * n)[:n]
else:
    row = "".join(rng.choice("01") for _ in range(n))
top = n - 1


def height():
    if kind == "heavy":
        base = 65535 if top >= 65535 else (1 << top.bit_length() - 1) - 1
        d = base
        for _ in range(rng.randint(0, 2)):
            d &= ~(1 << rng.randrange(16))
        if rng.random() < 0.3 and top >= 98303:
            d = 98303 & ~(1 << rng.randrange(15))
        return min(d, top)
    if kind == "power":
        d = (1 << rng.randrange(17)) + rng.choice([-1, 0, 0, 1])
        return d if 0 <= d <= top else 0
    if kind == "same":
        return max(0, top // 2)
    if kind == "long":
        return rng.randint(max(0, top - 2000), top)
    return rng.randint(0, top)


print(n, q)
print(row)
for _ in range(q):
    d = height()
    l = rng.randint(1, n - d)
    print(l, l + d)
