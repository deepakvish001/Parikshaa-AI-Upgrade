import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = A[1], A[2], A[3]
if kind == "first":
    sr, sc = 1, 1
elif kind == "last":
    sr, sc = r, c
elif kind == "topright":
    sr, sc = 1, c
elif kind == "bottomleft":
    sr, sc = r, 1
elif kind == "mid":
    sr, sc = (r + 1) // 2, (c + 1) // 2
else:
    sr, sc = rng.randint(1, r), rng.randint(1, c)
print(r, c, sr, sc)
