import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
def patient(w):
    if w == 1:
        return rng.choice([0, 1000000000, rng.randint(0, 9)])
    if w == 2:
        return "".join(rng.choice("ab") for _ in range(rng.choice([1, 1, 3, 10])))
    return rng.choice([10**18, 3000000000, rng.randint(0, 10**12)])
for i in range(q):
    w = 3 if kind == "small" else 1 if kind == "tokens" else rng.randint(1, 3)
    p_admit = {"full": 80, "drain": 25, "cycle": 50}.get(kind, 55)
    if kind == "cycle":
        w = 1
    if rng.randint(1, 100) <= p_admit:
        print(w, "A", patient(w))
    else:
        print(w, "D")
