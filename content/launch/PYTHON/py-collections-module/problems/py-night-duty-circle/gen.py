import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
pool = ["asha", "bina", "chitra", "devi", "ela", "farah"]


def name():
    if kind == "same":
        return "asha"
    if n <= 20:
        return rng.choice(pool)
    return "".join(rng.choice("abcdefgh") for _ in range(rng.randint(1, 8)))


print(n, q)
print(*[name() for _ in range(n)])
for i in range(q):
    x = rng.random()
    big = 10**9 if kind in ("huge", "negative") else 2 * n + 3
    k = rng.randint(-big, big)
    if kind == "negative":
        k = -abs(k)
    if kind == "huge":
        k = rng.choice([10**9, -10**9, 999999999])
    if kind == "drain" and x < 0.6:
        print("D")
    elif x < 0.35:
        print("R", k)
    elif x < 0.5:
        print("D")
    elif x < 0.65:
        print("J", name())
    else:
        print("F")
