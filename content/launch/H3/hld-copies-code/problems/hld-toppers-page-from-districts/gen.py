import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, s, most, top, pages, big, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
names = [f"{c}{d}" for c in "abcdefghijklmnopqrstuvwxyz" for d in range(400)]
rng.shuffle(names)
out, total = [str(s)], 0
for i in range(s):
    size = rng.randint(0, most)
    if rng.random() < 0.15:
        size = 0
    if kind == "one":
        size = most if i == s // 2 else rng.randint(0, 2)
    size = min(size, 6000 - total)
    total += size
    low = 0 if kind != "one" or i != s // 2 else top // 2
    marks = sorted((rng.randint(low, top) for _ in range(size)), reverse=True)
    out.append(" ".join(f"{names.pop()}:{m}" for m in marks) or "-")
for _ in range(pages):
    out.append(f"page {rng.randint(1, big)}")
print(len(out))
print("\n".join(out))
