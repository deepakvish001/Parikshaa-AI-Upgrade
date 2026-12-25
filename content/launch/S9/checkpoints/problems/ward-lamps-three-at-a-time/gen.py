import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
s = [rng.randint(0, 1) for _ in range(n)]
if kind == "random":
    d = [rng.randint(0, 1) for _ in range(n)]
elif kind == "same":
    d = [0] * n
elif kind == "all":
    d = [1] * n
elif kind == "sparse":
    d = [1 if rng.random() < 0.1 else 0 for _ in range(n)]
elif kind == "colour":
    d = [1 if i % 3 == 0 else 0 for i in range(n)]
elif kind == "blocks":
    d = []
    while len(d) < n:
        d += rng.choice([[1, 1, 1], [0, 0, 0], [1, 0, 0, 1], [0]])
    d = d[:n]
else:
    d = [1 if i % 2 == 0 else 0 for i in range(n)]
print(n)
print("".join(map(str, s)))
print("".join(str(a ^ b) for a, b in zip(s, d)))
