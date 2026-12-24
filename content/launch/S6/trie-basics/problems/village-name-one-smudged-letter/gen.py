import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, size, al = A[1], A[2], A[3], A[4]
low = A[5]
def word(lo):
    return "".join(rng.choice(al) for _ in range(rng.randint(lo, size)))
print(n, q)
for _ in range(n):
    print(word(low))
for _ in range(q):
    print(word(low))
