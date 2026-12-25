import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "small":
    rows = [(rng.randint(1, 5), rng.randint(1, 4)) for _ in range(n)]
elif kind == "same":
    rows = [(7, 7)] * n
elif kind == "samepages":
    rows = [(rng.randint(1, 8), 3) for _ in range(n)]
elif kind == "samevalue":
    rows = [(9, rng.randint(1, 9)) for _ in range(n)]
elif kind == "up":
    rows = [(i + 1, i + 1) for i in range(n)]
elif kind == "down":
    rows = [(n - i, n - i) for i in range(n)]
elif kind == "crossed":
    rows = [(i + 1, n - i) for i in range(n)]
elif kind == "blocks":
    rows = [(i * 3 // n * 100 + rng.randint(1, 3), i * 3 // n * 100 + 50) for i in range(n)]
elif kind == "noisy":
    rows = [(min(100000, i + rng.randint(1, 30)), min(100000, i // 3 + rng.randint(1, 30))) for i in range(n)]
elif kind == "extremes":
    rows = [(rng.choice((1, 50000, 100000)), rng.choice((1, 100000))) for _ in range(n)]
else:
    rows = [(rng.randint(1, 100000), rng.randint(1, 100000)) for _ in range(n)]
print(n)
for a, b in rows:
    print(a, b)
