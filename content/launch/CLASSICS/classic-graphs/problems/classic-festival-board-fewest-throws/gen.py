import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, percent = A[1], A[2], A[3]
last = n * n
jump = [-1] * (last + 1)
for s in range(2, last):
    if rng.randint(1, 100) <= percent:
        if kind == "up":
            jump[s] = rng.randint(s + 1, last)
        elif kind == "down":
            jump[s] = rng.randint(1, s - 1)
        else:
            jump[s] = rng.randint(1, last)
if kind == "wall":
    start = rng.randint(2, max(2, last - 7))
    for s in range(start, min(start + 6, last)):
        jump[s] = rng.randint(1, start - 1) if start > 2 else 1
if kind == "falls":
    jump = [-1] * (last + 1)
    for s in range(2, last):
        if s % 7 != 0:
            jump[s] = 1 if s % 7 == 3 else -1
print(n)
for r in range(n - 1, -1, -1):
    row = jump[r * n + 1:(r + 1) * n + 1]
    if r % 2 == 1:
        row.reverse()
    print(*row)
