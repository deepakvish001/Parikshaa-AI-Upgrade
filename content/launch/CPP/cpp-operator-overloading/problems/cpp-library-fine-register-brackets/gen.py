import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, pool, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"
def word(i):
    s = ""
    for _ in range(6):
        s += letters[i % 26]
        i //= 26
    return s
def name():
    if kind == "short":
        return "a" * rng.randint(1, 4)
    return word(rng.randrange(pool))
print(q)
for i in range(q):
    r = rng.randint(1, 100)
    if kind == "fresh":
        if i % 10 == 9:
            print("look", word(rng.randrange(i)))
        else:
            print("add", word(i), rng.randint(0, 10000))
        continue
    if kind == "looks" and i > q // 2:
        r = 80 if r < 95 else 95
    if r <= 30:
        print("add", name(), rng.choice([0, 1, 10000, rng.randint(0, 10000)]))
    elif r <= 45:
        print("set", name(), rng.choice([0, rng.randint(0, 10000)]))
    elif r <= 60:
        print("copy", name(), name())
    elif r <= 90:
        print("look", name())
    else:
        print("size")
