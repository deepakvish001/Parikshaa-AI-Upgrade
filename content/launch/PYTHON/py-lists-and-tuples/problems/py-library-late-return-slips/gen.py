import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
words = ["gita", "atlas", "maths", "poems"] if kind != "one" else ["atlas"]
k = rng.randint(0, n)
if kind in ("full", "one", "edge", "late", "never"):
    k = n
print(n, k)
print(*[rng.choice(words) for _ in range(n)])
if kind == "late":
    due, back = [1] * n, [365] * k
elif kind == "never":
    due = [rng.randint(100, 365) for _ in range(n)]
    back = [rng.randint(1, due[i]) for i in range(k)]
else:
    due = [rng.randint(1, 365) for _ in range(n)]
    if kind in ("edge", "one"):
        due = [rng.randint(10, 20) for _ in range(n)]
        back = [due[i] + rng.randint(-1, 1) for i in range(k)]
    else:
        back = [rng.randint(1, 365) for _ in range(k)]
print(*back)
print(*due)
