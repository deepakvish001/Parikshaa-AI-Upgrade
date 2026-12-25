import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, hi = A[1], A[2]
letters = "abc"
n = hi if kind == "big" else rng.randint(1, hi)
m = hi if kind == "big" else rng.randint(1, hi)
a = "".join(rng.choice(letters) for _ in range(n))
b = "".join(rng.choice(letters) for _ in range(m))
i = j = 0
c = []
while i < n or j < m:
    if i < n and (j == m or rng.random() < 0.5):
        c.append(a[i])
        i += 1
    else:
        c.append(b[j])
        j += 1
for k in range(len(c)):
    if rng.random() < (0.3 if kind == "small" else 0.05):
        c[k] = rng.choice(letters)
print(a)
print(b)
print("".join(c))
