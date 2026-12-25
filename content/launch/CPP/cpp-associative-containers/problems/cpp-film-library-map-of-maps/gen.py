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
    made = []
    for i in range(q // 2):
        made.append(word(6))
        print(1, "ab"[i % 2], made[-1], 1)
    for i in range(q - q // 2):
        print(3, "ab"[i % 2])
else:
    big = kind == "big"
    gs = [word(rng.randint(1, 10)) for _ in range(300 if big else rng.randint(1, 3))]
    ts = [word(rng.randint(1, 10)) for _ in range(2000 if big else rng.randint(1, 4))]
    for _ in range(q):
        k = rng.choices([1, 2, 3, 4], [4, 4, 2, 1] if kind != "lend" else [2, 6, 2, 2])[0]
        g = rng.choice(gs)
        if k == 1:
            print(1, g, rng.choice(ts), rng.randint(1, 1000 if big else 2))
        elif k == 2:
            print(2, g, rng.choice(ts))
        elif k == 3:
            print(3, g)
        else:
            print(4)
