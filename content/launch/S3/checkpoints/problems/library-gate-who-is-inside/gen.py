import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, pool, length = A[1], A[2], A[3]
names = []
seen = set()
while len(names) < pool:
    name = "".join(rng.choice("abcdefghij" if length < 4 else "abcdefghijklmnopqrstuvwxyz") for _ in range(rng.randint(1, length)))
    if name not in seen:
        seen.add(name)
        names.append(name)
print(n)
if pool >= n:
    print(*names[:n])
else:
    print(*[rng.choice(names) for _ in range(n)])
