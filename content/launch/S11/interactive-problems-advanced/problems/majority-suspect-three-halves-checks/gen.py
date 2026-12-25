import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = rng.randint(1, 10**9)
other = big % 10**9 + 1
need = n // 2 + 1
def rest(count, variety):
    out = []
    for i in range(count):
        v = i + 1 if variety == 0 else rng.randint(1, variety)
        if v == big:
            v = other
        out.append(v)
    return out
if kind == "all":
    a = [big] * n
elif kind == "distinct":
    a = rng.sample(range(1, 10**9), n)
elif kind == "justmajority":
    a = [big] * need + rest(n - need, 3)
    rng.shuffle(a)
elif kind == "justshort":
    a = [big] * (n // 2) + [other] * (n - n // 2)
    rng.shuffle(a)
elif kind == "halfdistinct":
    a = [big] * (n // 2) + rng.sample(range(10**9 - 2 * n, 10**9), n - n // 2)
    rng.shuffle(a)
elif kind == "tail":
    a = rest(n - need, 0) + [big] * need
elif kind == "front":
    a = [big] * need + rest(n - need, 2)
elif kind == "alternate":
    a = [big if i % 2 == 0 else other for i in range(n)]
elif kind == "alternatepairs":
    a = [big if (i // 2) % 2 == 0 else other for i in range(n)]
elif kind == "mostly":
    a = [big] * (n * 9 // 10) + rest(n - n * 9 // 10, 4)
    rng.shuffle(a)
elif kind == "trap":
    half = (n - 1) // 2
    a = [other] * half + [big] * half + [rng.randint(1, 10**9)] * (n - 2 * half)
elif kind == "two":
    a = [rng.choice([1, 2]) for _ in range(n)]
else:
    a = [rng.randint(1, 3) for _ in range(n)]
print(n)
print(*a)
