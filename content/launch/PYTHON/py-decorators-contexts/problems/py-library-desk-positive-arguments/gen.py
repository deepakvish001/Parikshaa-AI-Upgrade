import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, hi, kind = A[0], A[1], A[2], A[3]

def good():
    return str(rng.randint(1, hi))

def bad():
    return rng.choice(["0", "-1", str(-rng.randint(1, hi)), "True", "False", "3.0", "2.5", "seven", "x"])

rate = {"good": 0.0, "mix": 0.2, "bad": 0.6, "all": 1.0, "zero": 0.15, "bool": 0.15, "named": 0.15}[kind]

def value():
    if rng.random() >= rate:
        return good()
    if kind == "zero":
        return "0"
    if kind == "bool":
        return rng.choice(["True", "False"])
    return bad()

print(q)
for _ in range(q):
    name = rng.choice(["issue", "renew"])
    keys = ["member", "book"]
    if name == "renew" and rng.random() < 0.6:
        keys.append("days")
    cut = rng.randint(0, len(keys))
    if kind == "named":
        cut = 0
    tail = keys[cut:]
    rng.shuffle(tail)
    words = [value() for _ in keys[:cut]] + [k + "=" + value() for k in tail]
    print(name, " ".join(words))
