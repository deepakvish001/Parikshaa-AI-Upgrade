import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
abc = "abcdefghijklmnopqrstuvwxyz"


def word(size, pool):
    return "".join(rng.sample(pool, size))


words = []
if kind == "short":
    words = [word(rng.randint(1, 3), abc[:8]) for _ in range(n)]
elif kind == "mixed":
    words = [word(rng.randint(1, 5), abc[:12]) for _ in range(n)]
    for i in range(0, n, 3):
        words[i] = words[i] + words[i][0]
elif kind == "bad":
    words = [word(rng.randint(1, 4), abc[:6]) * 2 for _ in range(n)]
elif kind == "same":
    w = word(3, abc)
    words = [w] * n
elif kind == "blocker":
    words = ["abcdefg"] + [word(4, abc[:14]) for _ in range(n - 1)]
    rng.shuffle(words)
elif kind == "wide":
    words = [word(rng.randint(1, 4), abc) for _ in range(n)]
elif kind == "long":
    words = [word(rng.randint(13, 26), abc) for _ in range(n)]
elif kind == "letters":
    words = list(abc[:n])
    rng.shuffle(words)
elif kind == "pairs":
    words = [word(2, abc) for _ in range(n)]
print(n)
print(*words)
