"""Args: seed mode [...].

large q dishes up : random calls, `up` percent of them orders.
anti  : many dishes on the board, then only hottest and coldest (slow for a search over dishes).
tall  : one dish with a very high count, then coldest and hottest (slow for a walk over counts).
ties  : a few dishes move up and down among the same small counts.
gaps  : whole counts empty out through cancel and drop, then both ends are asked.
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "tall":
    q = 60000
    print(q)
    dish = rng.randint(1, 10**5)
    for i in range(30000):
        print("O", dish)
    for i in range(30000):
        print(rng.choice("LLLH"))
elif mode == "ties":
    q = 60000
    print(q)
    for i in range(q):
        if i % 2:
            print("HL"[i // 2 % 2])
        else:
            r, d = rng.random(), rng.randint(1, 8)
            print("O" if r < 0.5 else "C" if r < 0.95 else "D", d)
elif mode == "gaps":
    q = 60000
    lines = []
    while len(lines) < q:
        a, b, c = rng.sample(range(1, 10**5), 3)
        lines += ["O %d" % a] * 2 + ["O %d" % b] * 4 + ["O %d" % c] * 6
        lines += ["H", "L", "C %d" % b, "D %d" % b, "H", "L", "C %d" % a, "C %d" % c, "H", "L"]
        lines += ["D %d" % c, "H", "L", "D %d" % a, "H", "L"]
    print(q)
    print("\n".join(lines[:q]))
elif mode == "anti":
    q = 60000
    print(q)
    for i in range(30000):
        print("O", i + 1)
    for i in range(30000):
        print(rng.choice("HL"))
else:
    q, dishes, up = A[2], A[3], A[4]
    print(q)
    for i in range(q):
        r = rng.randrange(100)
        d = rng.randint(1, dishes)
        if r < up:
            print("O", d)
        elif r < up + 20:
            print("C", d)
        elif r < up + 26:
            print("D", d)
        else:
            print(rng.choice("HL"))
