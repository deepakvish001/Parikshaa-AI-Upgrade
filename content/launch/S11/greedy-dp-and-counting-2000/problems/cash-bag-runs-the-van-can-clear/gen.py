import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, C, K, kind = A[1], A[2], A[3], A[4]
half = C // 2
if kind == "random":
    w = arr(n, 1, C)
elif kind == "light":
    w = arr(n, 1, max(1, half))
elif kind == "heavy":
    w = arr(n, half + 1, C) if C > 1 else [1] * n
elif kind == "exact":
    w = []
    for i in range(n):
        x = rng.choice([1, 2, 3, max(1, half)])
        x = max(1, min(C - 1, x))
        w.append(rng.choice([x, C - x]) if C > 1 else 1)
elif kind == "half":
    w = [max(1, half + rng.randint(0, 1)) for _ in range(n)]
elif kind == "near":
    w = [max(1, min(C, half + rng.randint(-3, 3))) for _ in range(n)]
elif kind == "blocks":
    block = max(1, n // 6)
    w = [max(1, rng.randint(1, max(1, half // 2))) if (i // block) % 2 == 0 else rng.randint(max(1, C - half // 2), C) for i in range(n)]
elif kind == "alternate":
    w = [max(1, C // 4) if i % 2 else max(1, C - C // 4) for i in range(n)]
elif kind == "sortedw":
    w = sorted(arr(n, 1, C))
elif kind == "reverse":
    w = sorted(arr(n, 1, C), reverse=True)
elif kind == "two":
    w = [rng.choice([max(1, C // 3), max(1, C - C // 3)]) for _ in range(n)]
elif kind == "ones":
    w = [1] * n
elif kind == "full":
    w = [C] * n
elif kind == "nofit":
    w = [max(1, min(C, C - C // 3 + rng.randint(0, C // 4))) if rng.random() < 0.5 else max(1, C // 2 - rng.randint(0, C // 16)) for _ in range(n)]
print(n, C, K)
print(*w)
