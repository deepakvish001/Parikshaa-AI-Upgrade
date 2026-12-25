import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "stars":
    s = "*" * n
elif kind == "ones":
    s = "1" * n
elif kind == "digits":
    s = "".join(rng.choice("0123456789") for _ in range(n))
elif kind == "nozero":
    s = "".join(rng.choice("123456789*") for _ in range(n))
elif kind == "low":
    s = "".join(rng.choice("012*") for _ in range(n))
elif kind == "tens":
    s = "".join(rng.choice(["10", "20", "*", "1*", "2*", "*6", "*7"]) for _ in range(n))[:n]
elif kind == "edge67":
    s = "".join(rng.choice("2*67") for _ in range(n))
elif kind == "good":
    s = "".join(rng.choice(["1", "2", "*", "10", "20", "26", "**"]) for _ in range(n))[:n]
else:
    s = "".join(rng.choice("0123456789*") for _ in range(n))
    if rng.random() < 0.7:
        s = s.replace("00", "1*")
print(s)
