import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def word(a, b, abc="abAB"):
    return "".join(rng.choice(abc) for _ in range(rng.randint(a, b)))
old = word(1, 3, "ab")
new = word(1, 4)
if kind == "grow":
    old = word(1, 2, "ab")
    new = rng.choice([old + old, "Z" + old, old + "Z", "x " + old + " y"])
if kind == "shrink":
    old = word(2, 4, "ab")
    new = old[:1]
if kind == "same":
    new = old
if kind == "max":
    old = "a"
    new = "a" * 20
home = word(1, 3)
print(home)
print(old)
print(new)
print(n)
for _ in range(n):
    r = rng.random()
    city = home if r < 0.3 else home + word(1, 2) if r < 0.45 else home[:-1] or word(1, 3) if r < 0.55 else word(1, 4)
    pin = "%06d" % rng.randint(0, 999999 if kind != "zeros" else 99)
    if kind in ("max", "long"):
        size = 300 - len(city) - 8
        street = "a" * size if kind == "max" else "".join(rng.choice([old, " ", "1", "-", "c"]) for _ in range(size))[:size]
    else:
        street = " ".join(rng.choice([word(1, 4), old, old + old, str(rng.randint(1, 99)) + "-" + word(1, 1)]) for _ in range(rng.randint(1, 4)))
    print(city + "," + street + "-" + pin)
