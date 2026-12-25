import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    s = [rng.choice("OI") for _ in range(n)]
elif kind == "outs":
    s = ["O"] * n
elif kind == "ins":
    s = ["I"] * n
elif kind == "zigzag":
    s = [("O" if i % 2 == 0 else "I") for i in range(n)]
elif kind == "gizgaz":
    s = [("I" if i % 2 == 0 else "O") for i in range(n)]
elif kind == "mountain":
    s = ["O"] * (n // 2) + ["I"] * (n - n // 2)
elif kind == "valley":
    s = ["I"] * (n // 2) + ["O"] * (n - n // 2)
else:
    depth, s = 0, []
    for i in range(n):
        if depth == 0 or (depth < n - i and rng.random() < 0.5):
            s.append("O")
            depth += 1
        else:
            s.append("I")
            depth -= 1
    for _ in range({"slip": 1, "slips": 1 + n // 8}.get(kind, 0)):
        p = rng.randrange(n)
        s[p] = "I" if s[p] == "O" else "O"
print("".join(s))
