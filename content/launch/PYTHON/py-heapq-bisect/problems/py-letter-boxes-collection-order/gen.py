import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, m, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"
names = set()
while len(names) < k:
    names.add("".join(rng.choice(letters) for _ in range(rng.randint(1, 8))))
names = sorted(names)
rng.shuffle(names)
print(k, m)
for i in range(k):
    if kind == "same":
        s, d = 5, 10
    elif kind == "small":
        s, d = rng.randint(0, 3), rng.randint(1, 3)
    elif kind == "late":
        s, d = i * 1000, 1000
    elif kind == "huge":
        s, d = rng.randint(999000, 1000000), rng.randint(999000, 1000000)
    else:
        s, d = rng.randint(0, 50), rng.randint(1, 40)
    print(names[i], s, d)
