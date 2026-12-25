import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = 1000 if kind == "big" else 4
words = ["ravi", "meena", "asha", "kabir", "tara", "om", "zoya"]
print(n, q)
print(*[rng.choice(words) for _ in range(n)])
for _ in range(q):
    c = rng.choice(["add", "take", "take", "show"] if kind != "big" else ["add", "add", "add", "take", "show"])
    i = 1 if kind == "one" else rng.randint(1, n)
    if c == "show":
        print(c, i)
    else:
        print(c, i, 1000 if kind == "big" else rng.randint(1, big))
