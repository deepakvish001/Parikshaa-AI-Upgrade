import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
names = ["depot", "market", "college", "station", "temple", "park", "mall", "school"]
if kind == "many":
    names = ["".join(rng.choice("abcdefgh") for _ in range(8)) for _ in range(n)]
print(n, m)
for _ in range(n):
    s = rng.choice(names[:2] if kind == "two" else names)
    s = "".join(c.upper() if rng.random() < 0.3 else c for c in s)
    if kind == "atmin":
        fare = max(0, min(500, m + rng.randint(-1, 1)))
    elif kind == "passes":
        fare = 0
    else:
        fare = rng.randint(0, 30)
    print(s, fare)
