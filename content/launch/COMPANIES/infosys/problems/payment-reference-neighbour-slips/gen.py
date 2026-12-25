import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def word(L, al):
    return "".join(rng.choice(al) for _ in range(L))
if kind == "tiny":
    k = rng.randint(1, n)
    codes = [word(rng.randint(1, 4), "ab") for _ in range(n)]
elif kind == "three":
    k = rng.randint(1, n)
    codes = [word(3, "abc") for _ in range(n)]
elif kind == "same":
    k = rng.randint(1, n)
    codes = [word(2, "a")] * n
elif kind == "near":
    k = rng.randint(1, 3)
    codes = [word(3, "ab") for _ in range(n)]
elif kind == "flip":
    k = n
    codes = [rng.choice(["ab", "ba"]) for _ in range(n)]
elif kind == "long":
    k = n // 2
    base = word(10, "abcdefghij")
    codes = []
    for _ in range(n):
        c = list(base)
        if rng.random() < 0.7:
            p = rng.randrange(9)
            c[p], c[p + 1] = c[p + 1], c[p]
        codes.append("".join(c))
else:
    k = n // 2
    codes = [word(rng.randint(7, 10), "abcdefghijklmnopqrstuvwxyz") for _ in range(n)]
print(n, k)
print("\n".join(codes))
