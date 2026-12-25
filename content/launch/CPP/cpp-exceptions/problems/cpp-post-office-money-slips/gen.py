import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]


def slip():
    k = kind if kind != "mix" else rng.choice(["clean", "junk", "big", "bad", "edge"])
    num = str(rng.randint(-1000, 1000))
    if k == "clean":
        return rng.choice(["", " ", "  "]) + rng.choice(["", "+"] if num[0] != "-" else [""]) + num
    if k == "junk":
        return num + rng.choice(["rs", " ", "  .", ".5", "-", " 7", "/-", "e3", "x1A"])
    if k == "big":
        base = rng.choice([2147483647, 2147483648, 2147483646, 3000000000, 10**15, 10**25])
        return rng.choice(["", "-", "+", " -"]) + str(base + rng.choice([0, 0, 1])) + rng.choice(["", "", "p"])
    if k == "edge":
        return rng.choice(["0x1F", "007", "-0", "+0", "+-4", "- 4", "--2", "+", "-", " ", "", "   12", "1,000", ".5"])
    return "".join(rng.choice("abz$#.,x +-") for _ in range(rng.randint(0, 4))) + rng.choice(["", num])


rows = [slip() for _ in range(n)]
rows[-1] = rows[-1].rstrip() or "0"
print(n)
print("\n".join(rows))
