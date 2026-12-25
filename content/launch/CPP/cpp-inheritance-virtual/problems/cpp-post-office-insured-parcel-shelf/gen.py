import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q = A[1]
kind = A[2] if len(A) > 2 else "mix"
print(q)
size = 0
for i in range(q):
    op = rng.choice([1, 2, 3])
    if kind == "insured": op = rng.choice([2, 2, 3])
    if kind == "plain": op = rng.choice([1, 1, 3])
    if kind == "fill": op = 2 if i < q * 3 // 4 else 3
    if kind == "bad" and rng.random() < 0.6: op = 3
    ident = rng.randint(1, 5 if kind == "same" else 10**9)
    if op == 1:
        print(1, ident); size += 1
    elif op == 2:
        print(2, ident, rng.randint(999999000, 10**9) if kind in ("fill", "insured") else rng.randint(1, 50)); size += 1
    else:
        k = rng.randint(1, size) if size and rng.random() < 0.8 else rng.choice([0, size + 1])
        print(3, k)
        if 1 <= k <= size: size -= 1
