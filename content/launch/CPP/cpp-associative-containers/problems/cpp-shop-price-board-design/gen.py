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
    half = q // 2
    for i in range(half):
        print(1, "aloo", rng.randint(1, 10 ** 9))
    for i in range(q - half):
        print(4, "aloo", rng.randint(9 * 10 ** 8, 10 ** 9))
else:
    big = kind == "big"
    pool = [word(rng.randint(1, 10)) for _ in range(200 if big else rng.randint(1, 3))]
    def price():
        return rng.randint(1, 10 ** 9) if big else rng.randint(1, 5)
    for _ in range(q):
        k = rng.choices([1, 2, 3, 4, 5], [5, 4, 2, 3, 2] if kind != "take" else [4, 7, 2, 2, 2])[0]
        if k == 5:
            print(5)
        elif k == 3:
            print(3, rng.choice(pool))
        else:
            print(k, rng.choice(pool), price())
