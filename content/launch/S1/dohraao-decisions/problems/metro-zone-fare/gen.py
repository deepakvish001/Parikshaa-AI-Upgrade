# Args: seed nlo nhi klo khi [mode]. Prints "n k s e" with nlo <= n <= nhi, klo <= k <= khi, 1 <= s, e <= n.
# Modes: any (default), same (s == e), samezone (s != e in one zone, when possible), back (s > e),
# fwd (s < e), mult (s or e is a multiple of k, the last station of its zone), far (s and e near the 2 ends).
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi, klo, khi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "any"
rng = random.Random(seed)
n = rng.randint(nlo, nhi)
k = rng.randint(klo, khi)
s, e = rng.randint(1, n), rng.randint(1, n)
if mode == "same":
    e = s
elif mode == "samezone":
    z = (s - 1) // k
    lo, hi = z * k + 1, min(n, z * k + k)
    if hi > lo:
        while e == s or not lo <= e <= hi:
            e = rng.randint(lo, hi)
elif mode in ("back", "fwd"):
    while s == e and n > 1:
        e = rng.randint(1, n)
    if (mode == "back" and s < e) or (mode == "fwd" and s > e):
        s, e = e, s
elif mode == "mult" and k <= n:
    s = k * rng.randint(1, n // k)
elif mode == "far":
    s, e = rng.randint(1, min(n, 1000)), rng.randint(max(1, n - 1000), n)
    if rng.random() < 0.5:
        s, e = e, s
print(n, k, s, e)
