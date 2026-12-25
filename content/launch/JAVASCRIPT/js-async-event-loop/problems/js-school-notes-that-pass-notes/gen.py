import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, a, b, kind = A[1], A[2], A[3], A[4]
words = ["pen", "map", "cap", "ink", "bag", "key", "fan", "lid", "art", "gym"]
kinds = ["now", "soon", "later"]
print(n, a, b)
for i in range(1, n + 1):
    p = rng.randint(0, i - 1)
    k = rng.choice(kinds)
    if kind == "flat":
        p = 0
    if kind == "chain":
        p = i - 1
    if kind == "star":
        p = 0 if i == 1 else 1
    if kind == "quick":
        k = rng.choice(["now", "soon"])
    if kind == "timers":
        k = rng.choice(["later", "later", "soon"])
    if kind == "nowchain":
        p = i - 1
        k = "now" if i % 10 else rng.choice(["soon", "later"])
    if kind == "bushy":
        p = rng.randint(0, min(i - 1, 4))
    print(p, k, rng.choice(words))
