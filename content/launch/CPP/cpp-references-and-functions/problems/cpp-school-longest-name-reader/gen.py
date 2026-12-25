import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
letters = "ab" if kind in ("same", "tiny") else "abcdefghijklmnopqrstuvwxyz"
lo, hi = {"same": (3, 3), "tiny": (1, 3), "long": (18, 20)}.get(kind, (1, 20))
print(n, q)
print(*["".join(rng.choice(letters) for _ in range(rng.randint(lo, hi))) for _ in range(n)])
for _ in range(q):
    i = rng.randint(1, n)
    print(i, i if kind == "self" else rng.randint(1, n))
