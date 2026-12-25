# Args: seed n maxa [mode]. Prints one test: n daily distances (1 <= a <= maxa).
# mode: random (default), equal, few (values 1..3), inc, dec, big (all maxa), blocks (runs of equal values),
#       valley (falls then rises), mid (large values with one tiny value in the middle),
#       mountain (rises then falls, every value twice), saw (rising teeth of 1000 days, each tooth ending low).
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxa = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "equal":
    a = [rng.randint(1, maxa)] * n
elif mode == "big":
    a = [maxa] * n
elif mode == "few":
    a = [rng.randint(1, min(3, maxa)) for _ in range(n)]
elif mode == "inc":
    a = sorted(rng.randint(1, maxa) for _ in range(n))
elif mode == "dec":
    a = sorted((rng.randint(1, maxa) for _ in range(n)), reverse=True)
elif mode == "blocks":
    a = []
    while len(a) < n:
        a += [rng.randint(1, maxa)] * rng.randint(1, 30)
    a = a[:n]
elif mode == "valley":
    a = sorted((rng.randint(1, maxa) for _ in range(n // 2)), reverse=True) + sorted(rng.randint(1, maxa) for _ in range(n - n // 2))
elif mode == "mountain":
    up = sorted(rng.randint(1, maxa) for _ in range(n // 2))
    a = up + up[::-1] + [1] * (n - 2 * (n // 2))
elif mode == "saw":
    a = []
    while len(a) < n:
        a += sorted(rng.randint(1, maxa) for _ in range(1000))
    a = a[:n]
elif mode == "mid":
    a = [rng.randint(max(1, maxa - maxa // 10), maxa) for _ in range(n)]
    a[n // 2] = 1
else:
    a = [rng.randint(1, maxa) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
