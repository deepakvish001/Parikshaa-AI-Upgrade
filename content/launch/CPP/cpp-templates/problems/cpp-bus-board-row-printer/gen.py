import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
def word():
    return "".join(rng.choice("abxy") for _ in range(10 if kind == "long" else rng.randint(1, 3)))
def num():
    if kind == "long":
        return rng.choice([-2147483648, 2147483647])
    return rng.choice([0, 0, -1, rng.randint(-50, 500)])
def big():
    return rng.choice([0, -9223372036854775808, 9223372036854775807, 10000000000])
def cap():
    return rng.choice("ABZ")
for _ in range(q):
    form = 0 if kind == "empty" else 1 if kind == "single" else 5 if kind == "long" else rng.randint(0, 5)
    sep = "none" if kind == "nosep" else rng.choice(["comma", "dash", "arrow", "bar", "none"])
    items = {0: lambda: [], 1: lambda: [word()], 2: lambda: [num(), word()], 3: lambda: [word(), num(), cap()],
             4: lambda: [num(), num(), num(), num()], 5: lambda: [word(), big(), cap(), word(), num()]}[form]()
    print(form, sep, *items)
