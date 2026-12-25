import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
big = 10**9
def chain(count, start):
    loads, before, now = [], 0, start
    while len(loads) < count and before < big:
        d = before + 1
        if d > big:
            break
        loads.append(d)
        before, now = now, now + d
    return loads
if kind == "chain":
    d = chain(n, 1)
    d += [big] * (n - len(d))
    rng.shuffle(d)
elif kind == "big":
    d = [rng.randint(1, 1000) if i % 100 == 0 else rng.randint(1000, big) for i in range(n)]
    d = [min(v, rng.choice([1, 5, 1000])) if i % 3 == 0 else v for i, v in enumerate(d)]
elif kind == "ones":
    d = [1] * n
elif kind == "huge":
    d = [big] * n
elif kind == "small":
    d = arr(n, 1, 9)
elif kind == "wide":
    d = arr(n, 1, 40)
else:
    d = [rng.randint(1, big) for _ in range(n)]
print(n, q)
print(*d)
for j in range(q):
    if j < q - 1 and rng.random() < 0.3:
        i = rng.randint(1, n)
        x = rng.choice(d) if kind != "rand" else rng.randint(1, big)
        if kind == "small":
            x = rng.randint(1, 9)
        if kind == "wide":
            x = rng.randint(1, 40)
        print(1, i, x)
        continue
    if kind == "chain":
        s = 1
    elif kind == "small":
        s = rng.randint(1, 8)
    elif kind == "wide":
        s = rng.randint(1, 20)
    elif kind in ("huge", "ones"):
        s = rng.choice([1, big, big - 1])
    elif kind == "big":
        s = rng.choice([big, 1000, 5])
    else:
        s = rng.randint(1, big)
    print(2, s, 0)
