import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
letters = "abcdefghijklmnopqrstuvwxyz"
def word(lo, hi):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))
if kind == "same":
    names = [word(3, 8)] * n
elif kind == "two":
    pool = [word(1, 4), word(1, 4)]
    names = [rng.choice(pool) for _ in range(n)]
elif kind == "long":
    names = [word(10, 10) for _ in range(n)]
else:
    names = [word(1, 10) for _ in range(n)]
print(*names)
for k in range(q):
    print(1 if kind == "one" else rng.randint(1, n))
