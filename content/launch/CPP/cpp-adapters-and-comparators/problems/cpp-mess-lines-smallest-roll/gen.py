import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, k, kind = A[1], A[2], A[3]
rolls = rng.sample(range(1, max(2 * q, 20) if kind == "small" else 1000001), q)
if kind == "down":
    rolls.sort(reverse=True)
if kind == "up":
    rolls.sort()
print(k, q)
for i in range(q):
    op = rng.choice([1, 1, 2])
    if kind in ("wide", "onefill", "down", "up"):
        op = 1 if i < q // 2 else 2
    if kind == "empty":
        op = rng.choice([1, 2, 2])
    if i == q - 1:
        op = 2
    if op == 2:
        print(2)
        continue
    c = rng.randint(1, k)
    if kind == "wide":
        c = k - i % k
    if kind == "onefill":
        c = k
    print(1, c, rolls[i])
