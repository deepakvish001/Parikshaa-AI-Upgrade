import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

h, q, kind = A[1], A[2], A[3]
print(h, q)
w = {"mix": (35, 15, 20, 20), "type": (80, 5, 5, 5), "undo": (30, 10, 45, 10), "redo": (30, 10, 30, 25), "cut": (30, 45, 10, 10)}.get(kind)
for i in range(q):
    if kind == "full":
        r = 0 if i < q - 50 or i % 2 else 2
    else:
        x, r, s = rng.randint(1, 100), 4, 0
        for j, v in enumerate(w):
            s += v
            if x <= s:
                r = j
                break
    if r == 0:
        print("A", rng.choice("ab" if q < 100 else "abcdefghijklmnopqrstuvwxyz"))
    else:
        print(" DURP"[r])
