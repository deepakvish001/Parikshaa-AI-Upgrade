import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

s, q, kind = A[1], A[2], A[3]
def pick(pool, lo=1, hi=4):
    size = rng.randint(lo, min(hi, len(pool)))
    return rng.sample(pool, size)
def text(a):
    return " ".join(map(str, [len(a)] + a))
everyone = list(range(s))
print(s, q)
for i in range(q):
    t = {"cross": "W", "apart": "I", "try": "T", "boom": "E"}.get(kind)
    if t is None:
        t = rng.choice("WWITTTE")
    if t == "W":
        a = pick(everyone, 2)
        if kind in ("cross", "mix") and rng.random() < 0.7:
            b = a[::-1]
        else:
            b = pick(everyone)
        print("W", text(a), text(b))
    elif t == "I":
        mixed = rng.sample(everyone, s)
        cut = rng.randint(1, s - 1)
        print("I", text(pick(mixed[:cut])), text(pick(mixed[cut:])))
    elif t == "T":
        a = pick(everyone, 2 if kind == "try" else 1)
        how = rng.randint(0, 3)
        if how == 0:
            busy = []
        elif how == 1:
            busy = [max(a)]
        elif how == 2:
            busy = pick(everyone)
        else:
            rest = [x for x in everyone if x not in a]
            busy = pick(rest) if rest else []
        print("T", text(busy), text(a))
    else:
        print("E", rng.randint(0, 1), text(pick(everyone)))
