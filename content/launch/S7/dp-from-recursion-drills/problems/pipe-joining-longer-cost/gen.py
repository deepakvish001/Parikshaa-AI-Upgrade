import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed, then the sizes read below; or seed and a mode word:
#   giant: one very long pipe among short ones
#   falling: lengths that shrink fast
#   spikes: a few very long pipes among short ones
#   saw: long and short in turn
#   small: lengths 1 to 3, many near ties
if isinstance(A[1], str):
    mode = A[1]
    n = 200
    if mode == "giant":
        values = [rng.randint(1, 100) for _ in range(n)]
        values[rng.randrange(n // 3)] = 10**6
    elif mode == "falling":
        values = [max(1, int(10**6 * 0.93**i)) for i in range(n)]
    elif mode == "spikes":
        values = [10**6 if rng.random() < 0.05 else rng.randint(1, 20) for _ in range(n)]
    elif mode == "saw":
        values = [rng.randint(900000, 10**6) if i % 2 else rng.randint(1, 9) for i in range(n)]
    else:
        values = [rng.randint(1, 3) for _ in range(n)]
    print(n)
    print(*values)
    sys.exit()


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, lo, hi = A[1], A[2], A[3]
print(n)
print(*arr(n, lo, hi))
