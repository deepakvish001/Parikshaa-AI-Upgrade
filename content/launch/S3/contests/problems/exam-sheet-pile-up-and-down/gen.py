import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind, n = A[1], A[2]
if kind == "small":
    n = rng.randint(1, n)
    pile = perm(n)
elif kind == "up":
    pile = list(range(1, n + 1))
elif kind == "down":
    pile = list(range(n, 0, -1))
elif kind == "swaps":
    pile = list(range(1, n + 1))
    for _ in range(rng.randint(1, max(1, n // 4))):
        i, j = rng.randrange(n), rng.randrange(n)
        pile[i], pile[j] = pile[j], pile[i]
elif kind == "random":
    pile = perm(n)
else:
    pile = [0] * n
    lo, hi = 0, n - 1
    for roll in range(1, n + 1):
        if (roll % 2 == 1) == (kind == "zig"):
            pile[hi] = roll
            hi -= 1
        else:
            pile[lo] = roll
            lo += 1
print(n)
print(*pile)
