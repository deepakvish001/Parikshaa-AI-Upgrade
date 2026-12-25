import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, alpha, hi = A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"[:alpha]
s = [rng.choice(letters) for _ in range(n)]
t = [s[i] if i < n else rng.choice(letters) for i in range(m)]
for i in range(m - 1):
    if rng.random() < 0.3:
        t[i], t[i + 1] = t[i + 1], t[i]
    elif rng.random() < 0.15:
        t[i] = rng.choice(letters)
print("".join(s))
print("".join(t))
print(rng.randint(1, hi), rng.randint(1, hi), rng.randint(1, hi))
