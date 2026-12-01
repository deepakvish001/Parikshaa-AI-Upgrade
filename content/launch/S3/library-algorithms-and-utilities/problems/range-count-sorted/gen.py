# Args: seed n q mode. Prints one test: n ledger amounts, then q queries "l r" with l <= r.
# Modes:
#   random - amounts and query ends anywhere in -2*10^9..2*10^9
#   small  - amounts -9..9 and query ends -11..11 (the brute checks these)
#   dup    - only 5 different amounts with many copies
#   tight  - query ends are amounts, or 1 above or below one (lower_bound(r) loses the copies of r)
#   ends   - amounts near -2*10^9 and 2*10^9, queries touch the extreme values
#   digit  - amounts 0..9 and query ends 0..9 (short numbers, so n and q can be 1.5*10^5)
#   anti   - amounts 0..9, every query is "0 9" (a scan over all n amounts per query is slow)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 2 * 10**9
if mode == "small":
    vals = [rng.randint(-9, 9) for _ in range(n)]
elif mode == "dup":
    kinds = [rng.randint(-M, M) for _ in range(5)]
    vals = [rng.choice(kinds) for _ in range(n)]
elif mode in ("digit", "anti"):
    vals = [rng.randint(0, 9) for _ in range(n)]
elif mode == "ends":
    vals = [rng.choice((-M, -M + 1, M - 1, M, 0)) for _ in range(n)]
else:
    vals = [rng.randint(-M, M) for _ in range(n)]


def end_point():
    if mode == "small":
        return rng.randint(-11, 11)
    if mode in ("digit", "anti"):
        return rng.randint(0, 9)
    if mode in ("tight", "dup", "ends"):
        return max(-M, min(M, rng.choice(vals) + rng.choice((-1, 0, 0, 1))))
    return rng.randint(-M, M)


lines = []
for _ in range(q):
    if mode == "anti":
        l, r = 0, 9
    else:
        l, r = end_point(), end_point()
        if l > r:
            l, r = r, l
    lines.append(f"{l} {r}")
print(n, q)
print(" ".join(map(str, vals)))
print("\n".join(lines))
