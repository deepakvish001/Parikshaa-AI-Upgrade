import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top = A[1], A[2]
m = n * (n + 1) // 2
k = rng.randint(1, m) if len(A) < 4 else max(1, m * A[3] // 100)
# Args: seed n top [percent of the windows that k is [mode]]
# modes: rising, falling, ties (long runs of three values), zigzag (0 and top in turn),
# spikes (quiet with a few jumps), zerokth (runs of equal readings; k is the number of
# calm windows plus the percent argument, so 0 lands on the last zero and 1 just past it)
mode = A[4] if len(A) > 4 else "random"
if mode == "rising":
    a = sorted(arr(n, 0, top))
elif mode == "falling":
    a = sorted(arr(n, 0, top), reverse=True)
elif mode == "zigzag":
    a = [(i % 2) * top for i in range(n)]
elif mode == "spikes":
    a = [top if rng.random() < 0.001 else rng.randint(0, 3) for _ in range(n)]
elif mode in ("ties", "zerokth"):
    a = []
    while len(a) < n:
        a += [rng.randint(0, 2) * (top // 2)] * rng.randint(1, 400)
    a = a[:n]
    if mode == "zerokth":
        calm = run = 0
        for i in range(n):
            run = run + 1 if i and a[i] == a[i - 1] else 1
            calm += run
        k = calm + A[3]
else:
    a = arr(n, 0, top)
print(n, k)
print(*a)
