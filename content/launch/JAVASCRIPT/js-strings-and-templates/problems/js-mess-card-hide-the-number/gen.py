import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t = A[1]
m = A[2]
kind = A[3]
chars = "abcXYZ0123456789"
print(t)
for _ in range(t):
    s = [rng.choice(chars)]
    for _ in range(rng.randint(0, m - 1)):
        s.append(rng.choice(chars + "  --" * 2))
    rng.shuffle(s)
    n = sum(c not in " -" for c in s)
    k = rng.randint(0, n + 2)
    if kind == "zero":
        k = 0
    if kind == "over":
        k = rng.randint(n, 100)
    if kind == "edge":
        k = max(0, n + rng.randint(-1, 1))
    if kind == "full":
        s = [rng.choice(chars) for _ in range(m)]
        k = rng.randint(0, 4)
    print(k, "".join(s))
