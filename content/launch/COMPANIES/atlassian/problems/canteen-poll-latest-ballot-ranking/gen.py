import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind in ("big", "crowd"):
    m = 10000
elif kind == "two":
    m = 2
else:
    m = rng.randint(3, 6)
print(n, m)
last = {}
for t in range(n):
    voter = rng.randint(1, max(2, n // 3))
    if kind in ("big", "crowd"):
        voter = 10**9 - t if kind == "crowd" else rng.randint(1, n)
    elif kind == "one":
        voter = 7
    c = rng.randint(0, 3)
    if kind == "first":
        c = 1
    c = min(c, m)
    choice = rng.sample(range(1, m + 1), c)
    if kind in ("repeat", "one") and voter in last and rng.random() < 0.5:
        choice = last[voter]
    last[voter] = choice
    print(voter, len(choice), *choice)
