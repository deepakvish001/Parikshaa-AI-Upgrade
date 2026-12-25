import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
words = ["ravi", "meena", "asha", "kabir", "tara", "om", "zoya"]
big = kind == "big"
print(n, q)
hostel = []
for i in range(1, n + 1):
    h = kind == "allh" or (kind != "alld" and rng.random() < 0.6) or i == 1 and kind != "alld"
    fee = 100000 if big else rng.randint(0, 20)
    if h:
        hostel.append(i)
        print("hostel", rng.choice(words), fee, rng.randint(1, 999))
    else:
        print("day", rng.choice(words), fee)
for _ in range(q):
    pool = ["pay", "show", "levy"] + (["eat", "eat"] if hostel else [])
    c = rng.choice(pool)
    if c == "levy":
        print(c, 100000 if big else rng.randint(0, 9))
    elif c == "eat":
        print(c, rng.choice(hostel), 100 if big else rng.randint(1, 3))
    elif c == "pay":
        print(c, rng.randint(1, n), 100000 if big else rng.randint(0, 100))
    else:
        print(c, rng.randint(1, n))
