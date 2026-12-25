import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "easy":
    s = "A" * n
elif kind == "zigzag":
    s = ["S"] * n
    for i in rng.sample(range(n), max(0, n // 2 - rng.randint(0, 1))):
        s[i] = "P"
    s = "".join(s)
elif kind == "split":
    a = n // 2 + rng.randint(-1, 1)
    s = "S" * a + "P" * (n - a)
elif kind == "mostly":
    s = "".join(rng.choice("AAAAAASP") for _ in range(n))
elif kind == "shylow":
    s = "".join(rng.choice("SSA" if i < n // 2 else "PPA") for i in range(n))
elif kind == "proudlow":
    s = "P" + "".join(rng.choice("PSA") for _ in range(n - 1))
elif kind == "shyhigh":
    s = "".join(rng.choice("PSA") for _ in range(n - 1)) + "S"
else:
    s = "".join(rng.choice("PSA") for _ in range(n))
print(n)
print(s)
