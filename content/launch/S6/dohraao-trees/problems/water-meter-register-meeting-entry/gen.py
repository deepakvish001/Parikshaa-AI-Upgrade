import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 100 if n <= 100 else 10**8 if n <= 50000 else 10**5
register = rng.sample(range(1, top + 1), n)
if kind == "sorted":
    register.sort()
elif kind == "zigzag":
    register.sort()
    register = [register.pop(0 if i % 2 else -1) for i in range(len(register))] if n <= 1000 else register[::-1]
print(n, q)
print(*register)
ordered = sorted(register)
for _ in range(q):
    if kind == "sorted" and n > 1000:
        a, b = rng.choice(ordered[-100:]), rng.choice(ordered[-100:])
    else:
        a, b = rng.choice(register), rng.choice(register)
    print(a, b)
