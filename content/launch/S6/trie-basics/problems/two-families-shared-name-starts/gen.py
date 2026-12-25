import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, size, al, head = A[1], A[2], A[3], A[4], A[5]
start = al[0] * head
def word():
    return start + "".join(rng.choice(al) for _ in range(rng.randint(1, size - head)))
print(n, m)
for _ in range(n + m):
    print(word())
