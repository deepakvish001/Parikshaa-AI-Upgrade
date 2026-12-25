import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

d, s, b, kind = A[1], A[2], A[3], A[4]
def word(i):
    t = ""
    i += 1
    while i:
        i, r = divmod(i - 1, 26)
        t = chr(97 + r) + t
    return t
print(d, s, b)
for count in (d, s):
    for i in rng.sample(range(max(1, count) * 4), count):
        if kind == "half":
            price = max(0, min(500, b // 2 + rng.randint(-1, 1)))
        elif kind == "same":
            price = min(500, b // 2)
        elif kind == "cheap":
            price = rng.randint(0, min(500, b // 2))
        else:
            price = rng.randint(0, 60)
        print(word(i), price)
