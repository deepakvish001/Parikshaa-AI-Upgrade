import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
def word():
    n = 10 if kind == "long" else rng.randint(1, 6)
    return "".join(rng.choice(letters) for _ in range(n))
print(q)
for _ in range(q):
    k = 1 if kind == "one" else 2 if kind == "two" else 3 if kind == "full" or kind == "long" else rng.randint(1, 3)
    age = rng.choice([-1, 0, 1, 119, 120, 121, -1000, 1000]) if kind == "edge" else rng.randint(-20, 140)
    row = [k, word()]
    if k >= 2:
        row.append(age)
    if k == 3:
        row.append(word())
    print(*row)
