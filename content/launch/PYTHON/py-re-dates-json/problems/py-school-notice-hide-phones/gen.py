import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, size, kind = A[1], A[2], A[3]
print(n)
def d(k): return "".join(rng.choice("0123456789") for _ in range(k))
for _ in range(n):
    s = ""
    for _ in range(rng.randint(1, size)):
        t = rng.choice([d(10), d(10), d(9), d(11), d(20), d(2), "call", "ph", "+91", "-", ":", ".", "No"])
        if kind == "clean":
            t = rng.choice(["meet", d(9), d(4), "at"])
        gap = rng.choice(["", " ", " ", "  ", "     "])
        if len(s) + len(gap) + len(t) > 200:
            break
        s += gap + t
    print(s or "ok")
