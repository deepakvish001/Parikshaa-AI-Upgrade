import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, u, c, k = A[1], A[2], A[3], A[4]
print(n)
if len(A) > 5:
    print(("UUC" * n)[:n])
else:
    print("".join(rng.choices("UCK", weights=[u, c, k], k=n)))
