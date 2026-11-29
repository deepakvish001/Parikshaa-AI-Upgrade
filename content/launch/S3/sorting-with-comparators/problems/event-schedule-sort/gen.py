# Args: seed n mode. Prints one test. Every name is different.
# Modes:
#   small  - start -3..3, length 0..3, names of 1..3 letters from a..d: many ties (the brute checks these)
#   random - start and end anywhere in -2*10^9..2*10^9, names of 1..8 letters
#   ties   - only 3 different starts and 3 different lengths: most events tie on start, many on both
#   wide   - starts close to -2*10^9 and close to 2*10^9, lengths up to 4*10^9 (breaks int subtraction)
#   hard   - a later end often has an earlier name, and the input is in reverse name order
#            (breaks a sort by length first and a sort that forgets the name)
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
LO, HI = -2 * 10**9, 2 * 10**9

names = set()
order = []
while len(order) < n:
    if mode == "small":
        name = "".join(rng.choice("abcd") for _ in range(rng.randint(1, 3)))
    else:
        name = "".join(rng.choice(string.ascii_lowercase) for _ in range(rng.randint(1, 8)))
    if name not in names:
        names.add(name)
        order.append(name)

rows = []
for name in order:
    if mode == "small":
        s = rng.randint(-3, 3)
        e = s + rng.randint(0, 3)
    elif mode == "ties":
        s = rng.choice([-1000, 0, 7000])
        e = s + rng.choice([0, 250, 999])
    elif mode == "wide":
        if rng.random() < 0.5:
            s = rng.randint(LO, LO + 1000)
        else:
            s = rng.randint(HI - 1000, HI)
        e = rng.randint(max(s, HI - 1000), HI) if rng.random() < 0.7 else rng.randint(s, min(HI, s + 1000))
    elif mode == "hard":
        s = rng.choice([-500000, 0, 500000, 1999999000])
        e = s + rng.randint(0, 20)
    else:
        a, b = rng.randint(LO, HI), rng.randint(LO, HI)
        s, e = min(a, b), max(a, b)
    rows.append((s, e, name))
if mode == "hard":
    rows.sort(key=lambda r: r[2], reverse=True)
print(n)
print("\n".join(f"{s} {e} {name}" for s, e, name in rows))
