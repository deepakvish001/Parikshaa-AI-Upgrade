import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, d, kind = A[1], A[2], A[3], A[4]
def name(i):
    s = ""
    while True:
        s = chr(97 + i % 26) + s
        i //= 26
        if i == 0:
            return s
pool = ["dal", "roti", "rice", "kheer", "poha", "idli", "chai", "paneer", "raita", "puri"] + [name(i) + "x" for i in range(d)]
pool = pool[:d]
if kind == "same":
    t = [pool[0]] * n
elif kind == "unique":
    t = [name(i) for i in range(n)]
    rng.shuffle(t)
elif kind == "even":
    t = [pool[i % len(pool)] for i in range(n)]
    rng.shuffle(t)
else:
    t = [pool[min(rng.randrange(len(pool)), rng.randrange(len(pool)))] for _ in range(n)]
print(n, k)
print(*t)
