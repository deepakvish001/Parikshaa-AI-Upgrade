import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for i in range(n):
    seat = rng.randint(1, 100000)
    words = ["".join(rng.choice("abcdeRSTUV") for _ in range(rng.randint(1, 6))) for _ in range(rng.randint(1, 4))]
    if kind == "one":
        name = words[0]
    elif kind == "long":
        name = "".join(rng.choice("abcdefgh ") for _ in range(39)) + "z"
    else:
        name = " ".join(words)
    if kind == "spaces" or (kind == "mix" and rng.random() < 0.25):
        name = " " * rng.randint(1, 3) + name
    if i < n - 1 and (kind == "blank" and rng.random() < 0.5 or kind == "mix" and rng.random() < 0.2):
        name = ""
    print(seat)
    print(name[:40].rstrip())
