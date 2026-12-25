import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, kind = A[1], A[2]
pool = ["H", "C", "Ca", "Co", "Cl", "O", "N", "Na", "B", "Be", "Uue", "Uub"]

def num(high):
    k = rng.randint(1, high)
    return "" if k == 1 and rng.random() < 0.7 else str(k)

def element(high):
    return rng.choice(pool) + num(high)

def small(budget, depth):
    parts = []
    for _ in range(rng.randint(1, budget)):
        if depth and rng.random() < 0.35:
            parts.append("(" + small(budget, depth - 1) + ")" + num(3))
        else:
            parts.append(element(3))
    return "".join(parts)

def names():
    out = []
    upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    for u in upper:
        out.append(u)
        for x in "abcdefghijklmnopqrstuvwxyz":
            out.append(u + x)
    return out

if kind == "small":
    text = small(size, 3)
elif kind == "multi":
    text = "".join(rng.choice(pool) + str(rng.randint(9, 30)) for _ in range(size))
    text = "(" + text + ")" + str(rng.randint(10, 25))
elif kind == "wrap":
    text = element(3)
    for _ in range(size):
        text = "(" + text + element(2) + ")" + num(2) if rng.random() < 0.5 else "(" + element(2) + text + ")" + num(2)
elif kind == "huge":
    text = "H999(" * 1 + "(" * 5 + element(9) + element(9) + ")999" * 5 + ")" + "O" + str(10**12 + rng.randint(0, 10**6))
    text = text.replace("H999(", "(H999", 1) + element(9)
elif kind == "flat":
    every = names()
    parts, length = [], 0
    while length < size - 16:
        part = rng.choice(every) + num(10**6)
        parts.append(part)
        length += len(part)
    text = "".join(parts)
elif kind == "deep":
    depth = size // 3
    text = "(" * depth + rng.choice(pool) * (size // 10) + ")" * depth
elif kind == "deepnames":
    depth = size // 4
    every = names()
    parts, length = [], 0
    while length < size - 2 * depth - 4:
        part = rng.choice(every)
        parts.append(part)
        length += len(part)
    text = "(" * depth + "".join(parts) + ")" * depth
elif kind == "comb":
    depth = size // 5
    text = "(" * depth + "H" + ")H" * depth
elif kind == "bigdeep":
    depth = size // 4
    twos = set(rng.sample(range(depth), 40))
    text = "(" * depth + "C" * (size // 8) + "".join(")2" if i in twos else ")" for i in range(depth))
else:
    text = ("((((((((((Na)9" * 1) + ")" * 9 + "N" * (size - 30)
print(text)
