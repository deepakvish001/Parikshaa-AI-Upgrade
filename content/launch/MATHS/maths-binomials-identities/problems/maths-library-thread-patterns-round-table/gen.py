import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
out = A[2:] if kind == "fix" else []
t = 0 if kind == "fix" else A[2]
print(len(out) if kind == "fix" else t)
for i in range(t):
    if kind == "tiny":
        n = rng.randint(1, 7)
    elif kind == "odd":
        n = rng.choice([1, 3, 5, 7])
    elif kind == "even":
        n = rng.choice([2, 4, 6, 8])
    elif kind == "mid":
        n = rng.randint(1, 500)
    elif kind == "big":
        n = rng.randint(90000, 100000)
    elif kind == "smooth":
        n = rng.choice([83160, 98280, 100000, 75600, 65536])
    else:
        n = 100000 - i % 7
    out.append(n)
print(*out)
