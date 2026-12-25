import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, width, kind = A[1], A[2], A[3]

def word(size):
    return "".join(rng.choice("abcdefghij") for _ in range(size))

top = min(20, width)
if kind == "one":
    words = [word(1) for _ in range(n)]
elif kind == "long":
    words = [word(rng.randint(max(1, top - 2), top)) for _ in range(n)]
elif kind == "half":
    words = [word(min(top, rng.choice([width // 2, (width - 1) // 2, 1]) or 1)) for _ in range(n)]
elif kind == "same":
    words = [word(min(top, 3))] * n
elif kind == "wide":
    words = [word(1 if rng.random() < 0.97 else 2) for _ in range(n)]
else:
    words = [word(rng.randint(1, min(top, int(kind[3:] or 20)))) for _ in range(n)]
total = 0
kept = []
for w in words:
    if total + len(w) > 200000:
        break
    total += len(w)
    kept.append(w)
print(len(kept), width)
print(*kept)
