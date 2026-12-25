import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, style = A[1], A[2]
print(q)
if style == "anti":
    half = q // 2
    for i in range(half):
        print("A", rng.randint(1, 10**9))
    for i in range(q - half - 1):
        print("F")
    print("T")
else:
    for i in range(q):
        r = rng.random()
        if i == q - 1 or r < 0.3:
            print("T")
        elif r < 0.75:
            print("A", rng.randint(1, 10**9 if style == "big" else 9))
        else:
            print("F")
