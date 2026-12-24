import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, size, al, share = A[1], A[2], A[3], A[4]
def word(hi):
    return "".join(rng.choice(al) for _ in range(rng.randint(1, hi)))
rows = []
added = 0
for i in range(q):
    if rng.randint(1, 100) <= share and i < q - 1:
        rows.append("add " + word(size))
        added += 1
    else:
        rows.append(f"ask {word(2 if rng.randint(1, 4) > 1 else size)} {rng.randint(1, max(1, added // len(al)))}")
print(q)
print("\n".join(rows))
