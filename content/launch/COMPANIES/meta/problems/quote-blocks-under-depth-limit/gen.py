import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abc"
k = rng.randint(0, 4)
if kind == "random":
    s = "".join(rng.choice("((()))ab") for _ in range(n))
elif kind == "brackets":
    s = "".join(rng.choice("()") for _ in range(n))
elif kind == "openheavy":
    s = "".join(rng.choice("((((()a") for _ in range(n))
elif kind == "closeheavy":
    s = "".join(rng.choice("()))))a") for _ in range(n))
elif kind == "letters":
    s = "".join(rng.choice(letters) for _ in range(n))
elif kind == "nested":
    h = n // 2
    s = "(" * h + ")" * h + "a" * (n - 2 * h)
    k = max(0, rng.randint(h // 2 - 1, h))
elif kind == "comb":
    s = ("((()())())" * (n // 10 + 1))[:n]
    k = rng.randint(1, 3)
elif kind == "zero":
    s = "".join(rng.choice("()ab") for _ in range(n))
    k = 0
else:
    s = "".join(rng.choice("()z") for _ in range(n))
    k = n // 2 + rng.randint(0, n // 2)
if n > 1000 and kind in ("random", "brackets", "openheavy"):
    k = rng.randint(n // 4, n)
print(n, min(k, 200000))
print(s)
