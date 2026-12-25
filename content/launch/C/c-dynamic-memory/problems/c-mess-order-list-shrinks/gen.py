import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
w = {"mix": [5, 3, 2, 1], "grow": [8, 1, 1, 0], "pop": [4, 6, 1, 0], "free": [5, 1, 1, 3], "wave": [1, 1, 0, 0]}[kind]
n = 0
for i in range(q):
    k = rng.choices([1, 2, 3, 4], w)[0]
    if kind == "wave":
        k = 1 if i < q // 2 else 2
    if k == 1:
        n += 1
        print(1, 1000000 if kind == "grow" else rng.randint(1, 9))
    elif k == 3:
        print(3, rng.randint(0, n))
    else:
        if k == 2:
            n = max(0, n - 1)
        else:
            n = 0
        print(k)
