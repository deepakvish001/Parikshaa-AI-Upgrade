import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
ab = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_#"
if kind == "small":
    k = rng.randint(-5, 5)
elif kind == "neg":
    k = -rng.randint(1, 1000000000)
elif kind == "big":
    k = rng.choice([1000000000, -1000000000, 999999999, 260, -260, 130])
else:
    k = rng.randint(-80, 80)
print(k)
print("".join(rng.choice("azAZ09-_#" if kind == "edges" else ab) for _ in range(n)))
