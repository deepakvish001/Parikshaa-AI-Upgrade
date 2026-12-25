import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, k, n, T, D = A[1], A[2], A[3], A[4], A[5]
if kind in ("late", "waves", "reverse"):
    # anti modes: a queue whose start minutes pass the 32-bit range, riders finishing exactly when the
    # next batch arrives, and higher numbers that become free first
    print(k, n)
    if kind == "late":
        for i in range(n):
            print(0, D - rng.randint(0, 1000))
    elif kind == "waves":
        for i in range(n):
            print(i // k * T, T - (0 if i % 3 else 1))
    else:
        for i in range(n):
            wave, place = divmod(i, k)
            print(wave * T, T - 1 - place)
    sys.exit()
print(k, n)
if kind == "random":
    for t in sorted(arr(n, 0, T)):
        print(t, rng.randint(1, D))
elif kind == "long":
    for i in range(n):
        print(i, D)
else:
    for t in sorted(arr(n, 0, T)):
        print(t - t % 3, 3 * rng.randint(1, 3))
