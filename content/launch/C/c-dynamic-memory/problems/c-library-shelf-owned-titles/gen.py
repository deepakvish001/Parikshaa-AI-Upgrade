import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
n = 0
copies = 0
def word():
    return "".join(rng.choice("abcde") for _ in range(rng.randint(1, 3 if q > 100 else 20 if kind == "long" else 4)))
for i in range(q):
    if kind == "adds":
        k = 5 if i == q - 1 else 1
    elif kind == "churn":
        k = rng.choice([1, 1, 2, 2, 3, 3, 5])
    else:
        k = rng.choice([1, 1, 1, 2, 3, 4, 5, 5])
    if k in (2, 3, 5) and n == 0:
        k = 1
    if k == 4:
        if copies >= (20 if q > 100 else 6):
            k = 1
        else:
            copies += 1
    if k == 1:
        print(1, word())
        n += 1
    elif k == 2:
        print(2, rng.randrange(n), word())
    elif k == 3:
        print(3, rng.randrange(n))
        n -= 1
    elif k == 4:
        print(4)
    else:
        print(5, rng.randrange(n))
