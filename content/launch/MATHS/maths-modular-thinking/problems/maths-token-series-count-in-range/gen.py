import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind, top = A[1], A[2], A[3], A[4]
a, b = rng.randrange(m), rng.randrange(m)
if kind == "zero":
    a = b = 0
elif kind == "fib":
    a, b = 0, 1 % m
elif kind == "half":
    a, b = (m // 2) % m, (m // 2) % m
print(m, a, b, q)
big = 10 ** 18 if top == 0 else top
seq = [a, b]
for _ in range(60):
    seq.append((seq[-1] + seq[-2]) % m)
for i in range(q):
    l = rng.randint(1, big)
    r = rng.randint(l, big)
    if top == 0 and i % 3 == 0:
        l, r = 1, big - rng.randint(0, 5)
    t = rng.choice(seq) if i % 4 else rng.randrange(m)
    print(l, r, t)
