import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size, slips, k = A[1], A[2], A[3], A[4]
letters = "a" if kind == "same" else "ab" if kind == "small" else "abcdefgh"
n = rng.randint(1, size) if kind == "small" else size
a = "".join(rng.choice(letters) for _ in range(n))
b = list(a)
for _ in range(slips):
    i = rng.randrange(len(b))
    op = rng.randint(0, 2)
    if op == 0:
        b[i] = "z"
    elif op == 1 and len(b) < 10**5:
        b.insert(i, "z")
    elif len(b) > 1:
        del b[i]
print(a)
print("".join(b))
print(k)
