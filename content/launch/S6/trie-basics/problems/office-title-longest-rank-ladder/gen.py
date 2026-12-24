import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, size, al, head = A[1], A[2], A[3], A[4]
seen = {}
start = al[0] * head
tries = 0
made = []
while len(made) < n and tries < 40 * n:
    tries += 1
    if made and rng.randint(1, 2) == 1:
        w = rng.choice(made) + "".join(rng.choice(al) for _ in range(rng.randint(1, 3)))
    else:
        w = start + "".join(rng.choice(al) for _ in range(rng.randint(1, size - head)))
    if len(w) <= size and w not in seen:
        seen[w] = True
        made.append(w)
rng.shuffle(made)
print(len(made))
print("\n".join(made))
