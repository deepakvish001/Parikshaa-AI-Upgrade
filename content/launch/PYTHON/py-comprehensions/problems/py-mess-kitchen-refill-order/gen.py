import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, a, b, kind = A[1], A[2], A[3], A[4]
def word(i):
    s = ""
    i += 1
    while i:
        i, r = divmod(i - 1, 26)
        s = chr(97 + r) + s
    return s
ids = rng.sample(range(max(1, n) * 3), n)
print(n, a, b)
for i in ids:
    if kind == "near":
        left = max(0, min(1000, rng.choice([a, b]) + rng.randint(-1, 1)))
    elif kind == "full":
        left = rng.randint(max(a, b), 1000)
    elif kind == "empty":
        left = 0
    else:
        left = rng.randint(0, 30)
    print(word(i), left)
