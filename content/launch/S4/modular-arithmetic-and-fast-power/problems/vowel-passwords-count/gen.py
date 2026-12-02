# Args: seed q maxn mode. Prints one test: q, then q lines, each with 1 integer n (1 <= n <= maxn).
# Size note: q is at most 10^4 and a line is at most 20 bytes, so the largest test is about 200 KB.
# Modes:
#   random - n uniform in 1..maxn
#   huge   - n in the top 10^6 below maxn
#   neg    - only n where 26^n mod M < 21^n mod M (M = 1000000007), so (26^n - 21^n) % M is
#            negative in C++ and Java if + M is forgotten
#   fermat - n near a multiple of M - 1, where both powers are close to 1 mod M
import random
import sys

M = 1000000007
args = sys.stdin.readline().split()
seed, q, maxn = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
ns = []
while len(ns) < q:
    if mode == "huge":
        n = rng.randint(max(1, maxn - 10 ** 6), maxn)
    elif mode == "fermat":
        top = max(1, maxn // (M - 1))
        n = (M - 1) * rng.randint(1, top) + rng.randint(-3, 3)
        if not 1 <= n <= maxn:
            continue
    else:
        n = rng.randint(1, maxn)
    if mode == "neg" and pow(26, n, M) >= pow(21, n, M):
        continue
    ns.append(n)
print(q)
print("\n".join(map(str, ns)))
