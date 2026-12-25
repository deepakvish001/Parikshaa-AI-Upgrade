import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


t, hi = A[1], A[2]
print(t)
for _ in range(t):
    red = arr(3, 0, hi)
    roll = rng.random()
    if roll < 0.3:
        blue = arr(3, 0, hi)
    elif roll < 0.5:
        blue = red[:]
    else:
        blue = red[:]
        i, j = rng.sample(range(3), 2)
        if roll < 0.75 and blue[i] > 0 and blue[j] < hi:
            blue[i] -= 1
            blue[j] += 1
        else:
            blue[i] = rng.randint(0, hi)
    print(*red, *blue)
