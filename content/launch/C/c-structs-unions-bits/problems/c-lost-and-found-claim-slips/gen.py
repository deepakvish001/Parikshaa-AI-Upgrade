import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
big = [9999999999, 4294967296 + 5, 2147483648, 5]
for _ in range(q):
    t = rng.choice("PTB")
    if kind in ("ticket", "token", "berth"):
        t = {"ticket": "P", "token": "T", "berth": "B"}[kind]
    if t == "B":
        print("B", rng.choice("ABS" if kind != "wide" else "ABCDEFGHSZ"), rng.randint(1, 3 if kind != "wide" else 100))
    else:
        if kind == "wide":
            x = rng.randint(0, 9999999999 if t == "P" else 1000000000)
        elif kind == "big" and t == "P":
            x = rng.choice(big)
        else:
            x = rng.randint(1, 3 if kind != "big" else 5)
        print(t, x)
