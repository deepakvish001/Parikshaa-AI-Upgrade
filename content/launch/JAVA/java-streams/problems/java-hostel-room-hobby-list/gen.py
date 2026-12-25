import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, kind = A[1], A[2]
words = ["chess", "carrom", "music", "art", "kabaddi", "reading", "dance", "yoga"]
def rnd():
    return "".join(rng.choice("abcdefghij") for _ in range(rng.randint(3, 8)))
print(r)
left = 5000
for i in range(r):
    if kind == "empty":
        c = 0
    elif kind == "full":
        c = min(10, left)
    else:
        c = rng.randint(0, 4)
    left -= c
    if kind == "one":
        row = ["chess"] * c
    elif kind in ("many", "full"):
        row = [rnd() for _ in range(c)]
    elif kind == "back":
        row = [words[(7 - i) % 8]] * c
    else:
        row = [rng.choice(words) for _ in range(c)]
    print(c, *row)
