import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
t, total = A[1], A[2]
names = ["Asha", "Ravi", "Meena", "Imran", "Kiran", "Pooja", "Dev", "Sana"]
print(t)
left = total
for i in range(t):
    k = max(1, left // (t - i))
    left -= k
    print(k)
    print("token;name;amount")
    for _ in range(k):
        if kind == "zeros":
            token = "0" * rng.randint(1, 4) + str(rng.randint(0, 9))
        elif kind == "plain":
            token = str(rng.randint(100, 999))
        elif kind == "short":
            token = str(rng.randint(0, 99)).zfill(rng.randint(1, 2))
        else:
            width = rng.randint(1, 6)
            token = str(rng.randint(0, 10 ** width - 1)).zfill(width)
        amount = 100000 if kind == "big" else rng.randint(0, 500)
        print(f"{token};{rng.choice(names)};{amount}")
