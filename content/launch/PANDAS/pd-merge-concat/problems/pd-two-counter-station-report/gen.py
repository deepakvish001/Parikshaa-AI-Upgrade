import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, s, m, kind = A[1], A[2], A[3], A[4]
def word(i):
    return "s" + chr(97 + i // 26 % 26) + chr(97 + i % 26)
zones = ["east", "west", "north", "south"]
print(t)
for _ in range(t):
    big = kind in ("big", "moved")
    ns = s if big else rng.randint(1, s)
    a = m if big else rng.randint(1, m)
    b = m if big else rng.randint(1, m)
    known = max(1, ns // (8 if kind == "moved" else 2))
    codes = [word(i) for i in range(known + 2)]
    print(ns, a, b)
    for _ in range(ns):
        print(word(rng.randrange(known)), rng.choice(zones[:2] if kind == "two" else zones))
    pool = codes if kind != "clean" else codes[:1]
    for size in (a, b):
        ids = rng.sample(range(1, max(size * (1 if kind == "two" else 3), size) + 1), size)
        for i in ids:
            print(i, rng.choice(pool), rng.choice(pool), rng.randint(1, 1000))
