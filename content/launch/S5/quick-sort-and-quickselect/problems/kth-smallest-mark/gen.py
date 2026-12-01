# Args: seed n q lo hi [mode] [kmode]. Prints one test: n marks in lo..hi and q values of k.
# Modes: random (default), sorted, reversed, allequal (every mark the same), few (5 different marks),
#        organ (increasing then decreasing).
# kmode: random (default), small (k = 1, 2, ...: the smallest marks), large (k = n, n-1, ...),
#        ends (1, n, the middle, and random).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
kmode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)

if mode == "allequal":
    a = [rng.randint(lo, hi)] * n
elif mode == "few":
    pool = [rng.randint(lo, hi) for _ in range(5)]
    a = [rng.choice(pool) for _ in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
    if mode == "sorted":
        a.sort()
    elif mode == "reversed":
        a.sort(reverse=True)
    elif mode == "organ":
        a.sort()
        a = a[0::2] + a[1::2][::-1]

if kmode == "small":
    ks = [min(n, i + 1) for i in range(q)]
elif kmode == "large":
    ks = [max(1, n - i) for i in range(q)]
elif kmode == "ends":
    ks = [1, n, (n + 1) // 2] + [rng.randint(1, n) for _ in range(q - 3)]
    ks = ks[:q]
else:
    ks = [rng.randint(1, n) for _ in range(q)]
print(n, q)
print(" ".join(map(str, a)))
print(" ".join(map(str, ks)))
