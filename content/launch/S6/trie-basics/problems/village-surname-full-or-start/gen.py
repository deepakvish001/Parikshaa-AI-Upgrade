import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, size, al, share = A[1], A[2], A[3], A[4]
def word():
    return "".join(rng.choice(al) for _ in range(rng.randint(1, size)))
rows = []
for i in range(q):
    kind = "add" if rng.randint(1, 100) <= share else "ask"
    rows.append(f"{kind} {word()}")
rows[-1] = f"ask {word()}"
print(q)
print("\n".join(rows))
