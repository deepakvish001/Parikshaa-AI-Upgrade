import random
import sys

# Args: seed q hi kind
#   mix / up / down  random positions, as given or sorted
#   tie      two far-apart streets taking turns, so half the steps have a tie
#   outward  each customer lives farther out than the one before, on alternate sides
#   dup      very many customers at just three places

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


q, hi, kind = A[1], A[2], A[3]
print(q)
values = arr(q, 0, hi)
if kind == "up":
    values.sort()
elif kind == "down":
    values.sort(reverse=True)
if kind == "tie":
    values = [rng.randint(0, 1000) if i % 2 == 0 else hi - rng.randint(0, 1000) for i in range(q)]
elif kind == "outward":
    step = hi // (2 * q)
    values = [hi // 2 + (-1) ** i * (i * step + rng.randint(0, step - 1)) for i in range(q)]
elif kind == "dup":
    spots = [0, rng.randint(1, hi - 1), hi]
    values = [rng.choice(spots) for _ in range(q)]
print(*values)
