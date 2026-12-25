import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
pool = ["bed", "lamp", "pump", "fan", "scan", "oxygen", "heart", "suction"]
print(q)
for _ in range(q):
    k = 8 if kind in ("full", "lastbroken", "long") else rng.randint(1, 8)
    broken = rng.randint(1, k) if rng.random() < 0.4 else 0
    fail = rng.randint(0, 1)
    if kind == "full":
        broken = 0
    if kind == "lastbroken":
        broken = k
    if kind == "first":
        broken = 1
    if kind == "fail":
        broken, fail = 0, 1
    names = [rng.choice(pool[:2] if kind == "same" else pool) for _ in range(k)]
    if kind == "long":
        names = ["".join(rng.choice("abcdefgh") for _ in range(8)) for _ in range(k)]
    print(k, broken, fail, *names)
