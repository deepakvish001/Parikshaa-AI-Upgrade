import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, top = A[1], A[2], A[3]
if kind == "same":
    s = [top] * n
elif kind == "up":
    s = list(range(top - n + 1, top + 1))
elif kind == "two":
    s = [rng.choice([top - 1, top]) for _ in range(n)]
elif kind == "onebig":
    s = [1] * n
    s[rng.randrange(n)] = top
elif kind == "pairs":
    s = [i // 2 + 1 for i in range(n)]
    rng.shuffle(s)
else:
    s = [rng.randint(1, top) for _ in range(n)]
print(n)
print(*s)
