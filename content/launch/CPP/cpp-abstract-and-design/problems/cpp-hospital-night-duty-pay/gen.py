import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 10**6 if kind == "big" else 5
print(n)
for _ in range(n):
    t = {"surgeons": "S", "nurses": "N", "doctors": "D", "visitors": "V"}.get(kind) or rng.choice("NDSSV" if kind != "big" else "NDS")
    if t == "V":
        print("V")
        continue
    def num():
        return top if kind == "big" else rng.randint(0, top)
    c = -1 if rng.random() < (0.2 if kind == "big" else 0.5) else num()
    if t == "S":
        print(t, num(), num(), c)
    else:
        print(t, num(), c)
