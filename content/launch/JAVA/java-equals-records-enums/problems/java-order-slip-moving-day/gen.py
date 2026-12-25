import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["ravi", "asha", "kiran", "meena"]
if kind == "one":
    names = ["ravi"]
big = kind in ("big", "moves")
days = 99999 if big else 3 if kind == "clash" else 8
booked = []
taken = set()
slips = []
print(q)
for i in range(q):
    t = rng.choice([1, 2, 2, 3, 4] if kind != "clash" else [1, 2, 2, 2, 3, 4])
    if big:
        t = 1 if i < q // 2 else (2 if kind == "moves" else rng.choice([2, 3, 4]))
    if not slips:
        t = 1 if t != 3 else 3
    name = "".join(rng.choice("abcdefghij") for _ in range(4)) if big else rng.choice(names)
    day = rng.randint(1, days)
    if t == 1:
        print(1, name, day, rng.randint(1, 9))
        if (name, day) not in taken:
            taken.add((name, day))
            slips.append([name, day])
    elif t == 2:
        s = rng.randrange(len(slips))
        n, d = slips[s]
        if kind == "same" and rng.random() < 0.5:
            day = d
        print(2, s + 1, day)
        if (n, day) not in taken:
            taken.discard((n, d))
            taken.add((n, day))
            slips[s][1] = day
    elif t == 3:
        if slips and rng.random() < 0.7:
            name, day = rng.choice(slips)
        print(3, name, day)
    else:
        print(4, rng.randint(1, len(slips)))
