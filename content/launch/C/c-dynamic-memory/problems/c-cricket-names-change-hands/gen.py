import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
def word():
    return "".join(rng.choice("abcdef") for _ in range(rng.randint(1, 10 if q < 100 else 3)))
for i in range(q):
    if kind == "swaps":
        k = 1 if i < q // 2 else (6 if i == q - 1 else 4)
    elif kind == "moves":
        k = rng.choice([1, 2, 2, 3, 3, 6])
    else:
        k = rng.choice([1, 1, 1, 2, 3, 4, 5, 6, 6])
    if k == 1:
        print(1, word())
    else:
        print(k)
