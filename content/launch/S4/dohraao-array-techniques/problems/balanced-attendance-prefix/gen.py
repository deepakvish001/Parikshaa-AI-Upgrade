# Args: seed n mode. Prints one test: "n", then a register of n letters P, A, L.
# Size: n is at most 8 * 10^5, so the largest input is about 800 KB, under the 900 KB cap.
# Modes:
#   random  - each day P, A or L with equal chance
#   noleave - each day P or A, no L (a plain random walk; often near 0)
#   pairs   - blocks "PA", "AP" or "L" in random order: the balance keeps coming back to 0
#   allleave- every day is L: every prefix is balanced (answer n)
#   onlyp   - every day is P: no prefix is balanced (answer 0)
#   endzero - random first half, then days chosen so the whole register ends balanced
#   lfront  - a long run of L first, then random P/A
#   drift   - P twice as likely as A, so the balance runs away from 0 (few or no answers)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

if mode == "noleave":
    s = [rng.choice("PA") for _ in range(n)]
elif mode == "pairs":
    s = []
    while len(s) < n:
        r = rng.random()
        if r < 0.15 or len(s) == n - 1:
            s.append("L")
        else:
            s.extend("PA" if r < 0.6 else "AP")
elif mode == "allleave":
    s = ["L"] * n
elif mode == "onlyp":
    s = ["P"] * n
elif mode == "endzero":
    half = n // 2
    s = [rng.choice("PAL") for _ in range(half)]
    bal = s.count("P") - s.count("A")
    rest = n - half
    # Close the balance in the remaining days; the extra days are equal pairs or L.
    if abs(bal) > rest:
        s = s[:0] + ["L"] * half
        bal = 0
    fix = ["A" if bal > 0 else "P"] * abs(bal)
    spare = rest - len(fix)
    filler = []
    while len(filler) < spare:
        if spare - len(filler) >= 2 and rng.random() < 0.6:
            filler.extend(rng.choice(["PA", "AP"]))
        else:
            filler.append("L")
    s += filler[:spare] + fix
elif mode == "lfront":
    k = n // 3
    s = ["L"] * k + [rng.choice("PA") for _ in range(n - k)]
elif mode == "drift":
    s = [rng.choice("PPA") for _ in range(n)]
else:
    s = [rng.choice("PAL") for _ in range(n)]
s = s[:n]
print(n)
print("".join(s))
