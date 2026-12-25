import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
top = {"tiny": 6, "one": 2, "heavy": 10**6, "rising": 10**6}.get(kind, 30)
print(q)
copies = 0
for i in range(q):
    b = 0 if kind in ("heavy", "rising", "one") else rng.randint(0, 2)
    d = rng.randint(1, top)
    if i == q - 1:
        print("ask", b, top)
        continue
    if kind in ("heavy", "rising"):
        if i < q // 2:
            day = i + 1 if kind == "rising" else d
            print("set", b, day, rng.randint(0, 10**6))
        elif rng.random() < 0.5:
            print("ask", b, d)
        else:
            e = rng.randint(1, top)
            print("changes", b, min(d, e), max(d, e))
        continue
    op = rng.choice(("set", "set", "set", "ask", "ask", "drop", "changes", "copy"))
    if op == "copy" and copies < (100 if kind != "nocopy" else 0):
        copies += 1
        print("copy", b, rng.randint(0, 2))
    elif op == "set" or op == "copy":
        print("set", b, d, rng.randint(0, 3 if kind == "tiny" else 10**6))
    elif op == "changes":
        e = rng.randint(1, top)
        print("changes", b, min(d, e), max(d, e))
    else:
        print(op, b, d)
