# Args: seed n maxv mode. Prints one test: n, then the n room numbers a[1..n].
# Size note: the statement allows n up to 10^5 and room numbers up to 10^9, but 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 10^5 use maxv up to 10^6
# (at most 8 bytes per value), and the tests with room numbers up to 10^9 use n up to 7 * 10^4.
# Modes (every list is shuffled at the end):
#   random - every room number uniform in 1..maxv
#   evens  - only even room numbers: no x + 1 is ever present, the answer is 0
#   blocks - short runs of consecutive rooms, each room repeated 1 to 4 times
#   pairs  - a few pairs x, x + 1, each side repeated many times
#   top    - rooms near maxv, maxv itself included (its x + 1 is never present)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "evens":
    a = [2 * rng.randint(1, maxv // 2) for _ in range(n)]
elif mode == "blocks":
    a = []
    while len(a) < n:
        base = rng.randint(1, max(1, maxv - 10))
        for x in range(base, base + rng.randint(1, 6)):
            if x > maxv:
                break
            a += [x] * rng.randint(1, 4)
    a = a[:n]
elif mode == "pairs":
    a = []
    while len(a) < n:
        x = rng.randint(1, maxv - 1)
        a += [x] * rng.randint(1, 50) + [x + 1] * rng.randint(1, 50)
    a = a[:n]
elif mode == "top":
    a = [maxv] * max(1, n // 10) + [rng.randint(max(1, maxv - 3 * n), maxv) for _ in range(n - max(1, n // 10))]
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
rng.shuffle(a)
print(n)
print(" ".join(map(str, a)))
