import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
row = ["1"] * n
if kind == "mixed" or kind == "stay":
    row = [rng.choice("01") for _ in range(n)]
elif kind == "sparse":
    row = ["0" if rng.random() < 0.15 else "1" for _ in range(n)]
elif kind == "free":
    row = ["0"] * n
taken = [i + 1 for i in range(n) if row[i] == "1"]
if kind == "order" or kind == "big":
    a = taken
elif kind == "back":
    a = taken[::-1]
elif kind == "middle":
    a = sorted(taken, key=lambda v: (abs(2 * v - n - 1), v))
elif kind == "gaps":
    a = [v for v in taken if v % 2 == 1] + [v for v in taken if v % 2 == 0]
else:
    a = taken[:]
    rng.shuffle(a)
if kind == "stay" or kind == "sparse":
    a = a[:len(a) * 2 // 3]
print(n, len(a), q)
print("".join(row))
print(*a)
for _ in range(q):
    x = rng.randint(1, n)
    if kind == "big" or kind == "middle":
        k = rng.randint(max(1, n - n // 10), n)
    elif kind == "back" or kind == "gaps":
        k = rng.randint(1, n)
    else:
        k = rng.choice([rng.randint(1, n), rng.randint(1, min(n, 4)), n, 1])
    print(x, k)
