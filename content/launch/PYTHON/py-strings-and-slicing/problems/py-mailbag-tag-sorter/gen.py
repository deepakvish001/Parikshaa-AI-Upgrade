import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, p, s, kind = A[1], A[2], A[3], A[4]
letters = "ab" if kind in ("tiny", "long") else "abAB1-"
def word(lo, hi):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))
size = 20 if kind == "long" else 3
front = [word(1, size) for _ in range(p)]
back = [word(1, size) for _ in range(s)]
print(n, p, s)
for x in front + back:
    print(x)
for _ in range(n):
    t = word(1, 8 if kind != "long" else 20)
    if front and rng.randint(1, 3) == 1:
        t = rng.choice(front) + t
    if back and rng.randint(1, 3) == 1:
        t = t + rng.choice(back)
    if rng.randint(1, 5) == 1:
        t = t.swapcase()
    print(t[:20])
