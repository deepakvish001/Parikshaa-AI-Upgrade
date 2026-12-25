import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
al = {"tiny": "ab", "case": "aAbB", "same": "a", "long": "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"}.get(kind, "abAB")
top = 20 if kind in ("long", "same") else 3
def word():
    return "".join(rng.choice(al) for _ in range(rng.randint(1, top)))
pool = [word() for _ in range(n)]
if kind == "prefix":
    base = "a" * 19
    pool = [base[:rng.randint(1, 19)] + rng.choice(["", "b"]) for _ in range(n)]
print(n, q)
for x in pool:
    print(x)
for _ in range(q):
    print(rng.choice(pool) if rng.randint(0, 1) else (rng.choice(pool)[:2] if kind == "prefix" else word()))
