import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
def word(a, b):
    return "".join(rng.choice("abcXY") for _ in range(rng.randint(a, b)))
print(t)
for _ in range(t):
    if kind == "exact":
        w = rng.randint(3, 40)
        k = max(1, w + rng.randint(-2, 1))
        print(w, word(k, k), word(1, 30))
    elif kind == "long":
        print(rng.randint(1, 40), word(40, 60), word(20, 30))
    elif kind == "wide":
        print(40, word(1, 20), word(1, 18))
    else:
        print(rng.randint(1, 12), word(1, 8), word(1, 6))
