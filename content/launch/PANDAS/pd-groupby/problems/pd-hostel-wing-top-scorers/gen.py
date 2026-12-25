import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, total, kind = A[1], A[2], A[3]
print(t)
left = total
for i in range(t):
    n = left if i == t - 1 else rng.randint(1, max(1, 2 * left // (t - i) - 1))
    n = max(1, min(n, left - (t - 1 - i)))
    left -= n
    nw = {"one": 1, "many": n}.get(kind, 4)
    k = {"big": 3000, "single": 1, "one": max(1, n - 1)}.get(kind, rng.randint(1, 4))
    print(n, k)
    rolls = rng.sample(range(1, 100001), n)
    if kind == "rising":
        rolls.sort(reverse=True)
    for j in range(n):
        wing = f"w{rng.randint(1, max(1, nw))}"
        points = 5 if kind == "same" else rng.randint(0, 3 if kind in ("ties", "rising", "single") else 1000)
        print(wing, rolls[j], points)
