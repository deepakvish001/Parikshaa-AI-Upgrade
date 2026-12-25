import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: id n hi shape. shape: any, up, same, down, tie (towers every 2*hi boards),
# plateau, ends.


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, hi, shape = A[1], A[2], A[3]
a = arr(n, 1, hi)
if shape == "up":
    a.sort()
if shape == "same":
    a = [hi] * n
if shape == "down":
    a = list(range(n, 0, -1))
if shape == "tie":
    # towers at equal distances, so the middle boards are tied between left and right
    a = [1 + rng.randint(0, 1) for _ in range(n)]
    for i in range(0, n, 2 * hi):
        a[i] = 10
if shape == "plateau":
    # long runs of equal height, each run a new height
    a = []
    while len(a) < n:
        a += [rng.randint(1, 50)] * rng.randint(n // 100 + 1, n // 20 + 1)
    a = a[:n]
if shape == "ends":
    # two equally tall ends around a flat hall
    a = [1] * n
    a[0] = a[-1] = hi
print(n)
print(*a)
