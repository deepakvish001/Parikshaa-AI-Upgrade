import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, q, kind = A
names = ["pen", "soap", "tea", "gum", "rice", "oil"]
if kind == "one":
    names = ["pen"]
if kind == "many":
    names = sorted({"".join(rng.choice("abcdefgh") for _ in range(rng.randint(1, 10))) for _ in range(80)})
print(n, q)
for i in range(n):
    qty = rng.choice([0, 1, 2, 1000, rng.randint(0, 9)])
    if kind == "zeros":
        qty = 0 if rng.random() < 0.8 else rng.randint(1, 3)
    if kind == "sold":
        qty = rng.randint(1, 5)
    print(rng.choice(names), qty)
for _ in range(q):
    print(rng.choice(names + ["salt"]))
