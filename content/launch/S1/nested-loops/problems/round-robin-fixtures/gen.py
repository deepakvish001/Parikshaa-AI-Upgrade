# Args: seed lo hi kk. Prints "n k" with lo <= n <= hi. kk = 0: k is random in 1..n; kk = -1: k = n; else k = min(kk, n).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi, kk = (int(x) for x in args[:4])
rng = random.Random(seed)
n = rng.randint(lo, hi)
if kk == 0:
    k = rng.randint(1, n)
elif kk == -1:
    k = n
else:
    k = min(kk, n)
print(n, k)
