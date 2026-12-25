import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
def d(k): return "".join(rng.choice("0012345789") for _ in range(k))
def cap(k): return "".join(rng.choice("ABKPZ") for _ in range(k))
for _ in range(n):
    s = cap(2) + "-" + d(4) + "/" + d(rng.randint(1, 2))
    bad = 0 if kind == "good" else rng.randint(1, 12)
    if bad == 1: s = "to " + s
    elif bad == 2: s += d(1) if s[-2] != "/" else d(2)
    elif bad == 3: s += rng.choice(["x", "-", "/2", "A"])
    elif bad == 4: s = s[1:]
    elif bad == 5: s = cap(1) + s
    elif bad == 6: s = s.replace("-" , "-" + d(1), 1)
    elif bad == 7: s = s[:3] + s[4:]
    elif bad == 8: s = s.lower()
    elif bad == 9: s = s.split("/")[0] + "/"
    elif bad == 10: s = s.replace("-", " ")
    if rng.random() < 0.4: s += " " + rng.choice(["fragile", "urgent 12", "see " + s[:9], "x"])
    print(s[:80])
