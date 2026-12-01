# Args: seed n W maxa [mode]. Prints one test: n dish prices (1 <= a <= maxa) and the combo limit W (1 <= W <= n).
# W = 0 in the args means W = n (no real limit). mode: random (default), equal, few (prices 1..3), inc, dec,
#       blocks (runs of equal prices), mid (one very cheap dish in the middle of expensive ones), valley.
import random
import sys

args = sys.stdin.readline().split()
seed, n, W, maxa = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if W <= 0 or W > n:
    W = n

if mode == "equal":
    a = [rng.randint(1, maxa)] * n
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
elif mode == "mid":
    a = [rng.randint(max(1, maxa - maxa // 10), maxa) for _ in range(n)]
    a[n // 2] = 1
elif mode == "valley":
    a = sorted((rng.randint(1, maxa) for _ in range(n // 2)), reverse=True) + sorted(rng.randint(1, maxa) for _ in range(n - n // 2))
else:
    a = [rng.randint(1, maxa) for _ in range(n)]
print(n, W)
print(" ".join(map(str, a)))
