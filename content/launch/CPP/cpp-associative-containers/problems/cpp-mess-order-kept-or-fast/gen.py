import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
import string
def word(k):
    return "".join(rng.choice(string.ascii_lowercase) for _ in range(k))
print(q)
if kind == "anti":
    for i in range(q // 2):
        print(1, word(8), rng.randint(1, 1000))
    for i in range(q - q // 2):
        print(4, word(3))
else:
    big = kind == "big"
    pool = [word(rng.randint(1, 10)) for _ in range(5000 if big else rng.randint(1, 5))]
    for _ in range(q):
        k = rng.choices([1, 2, 3, 4, 5], [5, 2, 2, 3, 1])[0]
        if k == 5:
            print(5)
            continue
        s = rng.choice(pool)
        if kind == "rich" and k == 1:
            print(1, pool[0], 10 ** 9)
        elif k == 1:
            print(1, s, rng.randint(1, 1000 if not big else 10 ** 9))
        else:
            print(k, s if rng.random() < 0.8 else word(rng.randint(1, 2)))
