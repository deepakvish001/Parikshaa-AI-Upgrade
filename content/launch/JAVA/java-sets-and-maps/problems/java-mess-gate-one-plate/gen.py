import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
pool = {"few": ["a", "A", "b"], "one": ["Ravi"], "case": ["Ravi", "ravi", "RAVI", "raVi", "Meena", "meena"]}.get(kind)
if kind == "mix":
    pool = ["".join(rng.choice("abAB") for _ in range(rng.randint(1, 2))) for _ in range(6)]
letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
print(q)
for i in range(q):
    if kind == "distinct":
        name = "".join(letters[(i // 52 ** k) % 52] for k in range(3)) + "stud"
    elif kind == "big":
        name = "".join(rng.choice("abc") for _ in range(rng.randint(1, 8)))
    else:
        name = rng.choice(pool)
    print(rng.choice("LD"), name)
