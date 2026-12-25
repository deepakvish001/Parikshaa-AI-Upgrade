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
    print(n)
    nb = {"one": 1, "many": n, "zero": 3}.get(kind, 4)
    ns = {"one": n, "repeat": 2, "zero": 3}.get(kind, max(2, n // 4))
    dead = {f"b{rng.randint(1, max(1, nb))}"} if kind == "zero" else set()
    for _ in range(n):
        block = f"b{rng.randint(1, max(1, nb))}"
        student = f"s{rng.randint(1, max(1, ns))}"
        money = rng.randint(0, 5 if kind in ("repeat", "zero") else 1000000)
        if block in dead or kind == "allzero":
            money = 0
        print(block, student, money)
