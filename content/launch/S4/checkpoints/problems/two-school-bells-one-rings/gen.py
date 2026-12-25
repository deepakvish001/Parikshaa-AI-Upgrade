import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import sys
if A[1] == "fixed":
    print(A[2], A[3], A[4])
    sys.exit(0)
top, tt = A[1], A[2]
a = rng.randint(1, top)
b = rng.randint(1, top)
if len(A) > 3:
    g = rng.randint(2, 1000)
    a = g * rng.randint(1, top // 1000)
    b = g * rng.randint(1, top // 1000)
print(a, b, rng.randint(max(1, tt // 2), tt))
