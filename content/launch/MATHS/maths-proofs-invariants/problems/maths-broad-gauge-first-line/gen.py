import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
if kind == "single":
    n = 1
print(n)
half = n // 2
hidden = perm(n)
for i in range(2, n + 1):
    word = []
    for j in range(1, i):
        if kind == "broad":
            c = "B"
        elif kind == "metre":
            c = "M"
        elif kind == "newmetre":
            c = "B" if i <= half else "M"
        elif kind == "newbroad":
            c = "M" if i <= half else "B"
        elif kind == "parity":
            c = "B" if (i + j) % 2 == 0 else "M"
        elif kind == "star":
            c = "B" if j == 1 else "M"
        elif kind == "groups":
            c = "B" if (i <= half) == (j <= half) else "M"
        elif kind == "rare":
            c = "B" if rng.randrange(20) == 0 else "M"
        elif kind == "often":
            c = "M" if rng.randrange(20) == 0 else "B"
        else:
            c = rng.choice("BM")
        word.append(c)
    print("".join(word))
