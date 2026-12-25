import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, b, n, kind = A
hi = {'mix': 20, 'short': 6, 'rich': 1000, 'cancel': 30}[kind]
q = 5 if kind != 'rich' else 30
print(n, b)
print(*[rng.randint(0, hi) for _ in range(n)])
for _ in range(b):
    end = rng.choices([1, 2, 3], [1, 1, 5] if kind == 'cancel' else [4, 3, 2])[0]
    k = rng.randint(0, 20 if b > 100 else 4)
    print(end, k)
    for _ in range(k):
        print(rng.randint(1, 2), rng.randint(1, n), rng.randint(1, q))
