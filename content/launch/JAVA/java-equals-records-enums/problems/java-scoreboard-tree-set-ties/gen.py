import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = kind == "big"
few = ["a", "b", "c", "ab", "ba", "d"]
def word(i):
    s = ""
    for _ in range(4):
        s = chr(97 + i % 26) + s
        i //= 26
    return s
top = 1 if kind == "ties" else 1000 if big or kind == "wide" else 3
low = 0 if kind != "wide" else 500
print(q)
for i in range(q):
    if big:
        if i < q * 3 // 4:
            print(1, word(i), rng.randint(0, 1000), rng.randint(0, 1000))
        else:
            r = rng.random()
            if r < 0.7:
                print(1, word(rng.randrange(q * 3 // 4)), rng.randint(0, 1000), rng.randint(0, 1000))
            elif r < 0.85:
                print(3, word(rng.randrange(q * 3 // 4)))
            else:
                print(2, word(rng.randrange(q * 3 // 4)))
        continue
    t = rng.choice([1, 1, 2, 3, 4] if kind != "remove" else [1, 1, 2, 2, 2, 3])
    if t == 1:
        print(1, rng.choice(few), rng.randint(low, top), rng.randint(0, top))
    elif t == 4:
        a = (rng.choice(few[:2]), rng.randint(0, 1), rng.randint(0, 1))
        b = a if rng.random() < 0.3 else (rng.choice(few[:2]), rng.randint(0, 1), rng.randint(0, 1))
        print(4, *a, *b)
    else:
        print(t, rng.choice(few))
