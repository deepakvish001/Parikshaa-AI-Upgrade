import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abcdefghij"
def word(size):
    return "".join(rng.choice(letters) for _ in range(size))
if kind == "mixed":
    width = rng.randint(6, 20)
    words = [word(rng.randint(1, min(6, width))) for _ in range(n)]
elif kind == "short":
    width = rng.randint(7, 25)
    words = [word(rng.randint(1, 3)) for _ in range(n)]
elif kind == "long":
    width = rng.randint(5, 12)
    words = [word(rng.randint(width // 2, width)) for _ in range(n)]
elif kind == "exact":
    width = rng.choice([7, 11, 15])
    words = [word(3) for _ in range(n)]
elif kind == "tiny":
    width = rng.randint(1, 3)
    words = [word(rng.randint(1, width)) for _ in range(n)]
elif kind == "wide":
    width = 80
    words = [word(rng.randint(1, 12)) for _ in range(n)]
elif kind == "full":
    width = 80
    words = [word(80) for _ in range(n)]
elif kind == "letters":
    width = 80
    words = [word(1) for _ in range(n)]
else:
    width = 80
    words = [word(rng.randint(38, 45)) for _ in range(n)]
print(n, width)
print(*words)
