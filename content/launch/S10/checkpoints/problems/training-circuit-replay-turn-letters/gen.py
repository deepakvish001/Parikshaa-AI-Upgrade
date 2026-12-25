import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
swap = {"L": "R", "R": "L", "S": "S"}
def rot(s, k):
    return s[k:] + s[:k]
def mirror(s):
    return "".join(swap[c] for c in reversed(s))
letters = rng.choice(["LS", "LR", "LRS", "S"])
plan = "".join(rng.choice(letters) for _ in range(n))
if kind == "period":
    unit = "".join(rng.choice("LRS") for _ in range(rng.randint(1, 4)))
    plan = (unit * (n // len(unit) + 1))[:n]
if kind == "forward" or kind == "period":
    flown = rot(plan, rng.randrange(n))
elif kind == "backward":
    flown = rot(mirror(plan), rng.randrange(n))
elif kind == "plain":
    flown = rot(plan[::-1], rng.randrange(n))
elif kind == "one":
    flown = list(rot(plan, rng.randrange(n)))
    i = rng.randrange(n)
    flown[i] = rng.choice([c for c in "LRS" if c != flown[i]])
    flown = "".join(flown)
elif kind == "both":
    unit = rng.choice(["LR", "S", "LSR", "LLRR"])
    plan = (unit * (n // len(unit) + 1))[:n]
    flown = rot(plan, rng.randrange(n))
elif kind == "nearF":
    plan = "S" * (n - 1) + "L"
    flown = "S" * (n - 1) + "R"
    if rng.random() < 0.3:
        flown = "S" * (n // 2) + "R" + "S" * (n - 1 - n // 2)
elif kind == "late":
    plan = "S" * (n - 2) + "LL"
    flown = rot(mirror(plan), n // 2)
elif kind == "block":
    plan = "S" * (n // 2) + "L" + "S" * (n - n // 2 - 1)
    flown = "S" * (n // 3) + "LL" + "S" * (n - n // 3 - 2)
    flown = flown[:n]
else:
    flown = "".join(rng.choice(letters) for _ in range(n))
print(plan)
print(flown)
