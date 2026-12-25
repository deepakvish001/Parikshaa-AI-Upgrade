import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind, w = A[1], A[2], A[3], A[4]
stock = arr(n, 0, top)
if kind == "leftpile":
    stock = [top if i < n // 2 else 0 for i in range(n)]
elif kind == "rightpile":
    stock = [0 if i < n // 2 else top for i in range(n)]
elif kind == "zig":
    size = max(1, n // 40)
    stock = [top if i // size % 2 == 0 else 0 for i in range(n)]
goal = stock[:]
if kind in ("leftpile", "rightpile"):
    goal.reverse()
else:
    rng.shuffle(goal)
if kind == "tight":
    low, high = goal[:], goal[:]
elif kind == "free":
    low, high = [0] * n, [top] * n
elif kind in ("leftpile", "rightpile"):
    low = [max(0, g - rng.randint(0, 1)) for g in goal]
    high = [min(1000, g + rng.randint(0, 1)) for g in goal]
elif kind == "short":
    low = [g + 1 for g in goal]
    high = [min(1000, x + rng.randint(0, 3)) for x in low]
elif kind == "zig":
    low = [rng.randint(0, top // 2) for _ in range(n)]
    high = [rng.randint(top // 2 + 1, top) for _ in range(n)]
else:
    low = [max(0, g - rng.randint(0, 1 + top // 3)) for g in goal]
    high = [min(1000, g + rng.randint(0, 1 + top // 3)) for g in goal]
print(n)
print(*stock)
print(*low)
print(*high)
if n > 1:
    if w == 1:
        print(*[rng.choice([1, 1, 1, 10]) for _ in range(n - 1)])
        print(*[rng.choice([1, 1, 1, 10]) for _ in range(n - 1)])
    else:
        print(*arr(n - 1, 1, w))
        print(*arr(n - 1, 1, w))
