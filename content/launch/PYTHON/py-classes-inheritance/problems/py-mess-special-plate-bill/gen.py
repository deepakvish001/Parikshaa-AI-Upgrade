import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
n, q = A[1], A[2]
big = 5 if kind == "small" else 1000
print(n, q)
kinds = {"plain": "p", "special": "s", "feast": "f"}
for i in range(n):
    k = kinds.get(kind, rng.choice("psf"))
    name = "".join(rng.choice("abc") for _ in range(rng.randint(1, 3 if kind == "small" else 10)))
    nums = [rng.choice([0, big, rng.randint(0, big)]) for _ in range({"p": 0, "s": 1, "f": 2}[k])]
    print(k, name, *nums)
for j in range(q):
    r = rng.random()
    i = rng.randint(1, n)
    if j == q - 1:
        print("show", i)
    elif r < (0.45 if kind == "prices" else 0.2):
        print("base", rng.choice([0, 40, big, rng.randint(0, big)]))
    elif r < 0.55:
        print("serve", i)
    elif r < 0.93:
        print("show", i)
    else:
        print("specials")
