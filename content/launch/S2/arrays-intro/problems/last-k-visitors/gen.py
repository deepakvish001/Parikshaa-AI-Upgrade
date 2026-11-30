# Args: seed n k maxv [mode]. Prints one test. k = 0 means "pick k at random in 1..n".
# Modes: random (default: ticket numbers in 1..maxv), rising (ticket numbers go up, as at a real gate,
#        so a reversed or shifted answer is easy to see).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, maxv = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, n)
if mode == "rising":
    start = rng.randint(1, max(1, maxv - 3 * n))
    a = []
    cur = start
    for _ in range(n):
        a.append(min(cur, maxv))
        cur += rng.randint(1, 3)
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
print(f"{n} {k}")
print(" ".join(map(str, a)))
