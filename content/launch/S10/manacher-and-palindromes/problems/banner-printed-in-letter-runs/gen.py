import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, kind, high = A[1], A[2], A[3]
letters, lengths = [], []
if kind == "alternate":
    letters = ["ab"[i % 2] for i in range(m)]
    lengths = [high] * m
elif kind == "cycle":
    letters = ["abc"[i % 3] for i in range(m)]
    lengths = [rng.randint(1, high) for _ in range(m)]
elif kind == "mirror":
    half = []
    for i in range((m + 1) // 2):
        half.append(rng.randint(1, high))
    lengths = half + half[: m // 2][::-1]
    letters = ["ab"[min(i, m - 1 - i) % 2] for i in range(m)]
    if m % 2 == 0:
        letters = ["ab"[i % 2] for i in range(m)]
elif kind == "ends":
    letters = ["ab"[i % 2] for i in range(m)]
    lengths = [1] * m
    lengths[0] = high
    lengths[-1] = max(1, high - 1)
elif kind == "uneven":
    letters = ["ab"[i % 2] for i in range(m)]
    lengths = [rng.choice((1, high)) for _ in range(m)]
else:
    last = ""
    for _ in range(m):
        last = rng.choice([c for c in ("abc" if kind == "three" else "ab") if c != last])
        letters.append(last)
        lengths.append(rng.randint(1, high))
print(m)
for c, x in zip(letters, lengths):
    print(c, x)
