import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, size, al, top, head = A[1], A[2], A[3], A[4], A[5]
seen = {}
start = "".join(rng.choice(al) for _ in range(head))
tries = 0
while len(seen) < n and tries < 50 * n:
    tries += 1
    seen[start + "".join(rng.choice(al) for _ in range(rng.randint(1, size - head)))] = True
print(len(seen))
for name in seen:
    print(name, rng.randint(0, top))
