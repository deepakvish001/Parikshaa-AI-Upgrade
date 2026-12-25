import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for _ in range(n):
    s = ""
    for _ in range(rng.randint(0, 8)):
        if kind == "many":
            s += "<<" + rng.choice(["ok", "late", "", "a>b", "x<y"]) + ">> "
        elif kind == "open":
            s += rng.choice(["<<", "<<", "a", ">", "<"])
        else:
            s += rng.choice(["<<", ">>", "<", ">", "torn", " ", "p1", ".", "<<>>"])
    print(s[:200])
