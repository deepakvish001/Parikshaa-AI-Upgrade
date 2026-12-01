# Args: seed q kind emode. Prints one input: q, then q lines "n e".
#   kind  - "small": n in 1..2000; "mid": n in 1..10^12; "rand": n spread over every size up to
#           2^63 - 1 (a random number of digits first); "near": n = x^e - 1, x^e or x^e + 1 for a
#           random large x, where a double root rounds the wrong way; "top": n in the last 10^6
#           values below 2^63 - 1, with 2^63 - 1 itself first, where lo + hi and mid * mid overflow
#   emode - "1", "2" or "3" fixes the exponent; "mix" picks 1, 2 or 3 for every question
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
kind, emode = args[2], args[3]
rng = random.Random(seed)
TOP = 2**63 - 1
assert 1 <= q <= 10000 and kind in ("small", "mid", "rand", "near", "top") and emode in ("1", "2", "3", "mix")


def root(n, e):
    lo, hi = 1, 1 << (64 // e)
    if e == 1:
        return n
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if mid ** e <= n:
            lo = mid
        else:
            hi = mid - 1
    return lo


lines = [str(q)]
for i in range(q):
    e = int(emode) if emode != "mix" else rng.choice((1, 2, 2, 3, 3))
    if kind == "small":
        n = rng.randint(1, 2000)
    elif kind == "mid":
        n = rng.randint(1, 10**12)
    elif kind == "rand":
        n = rng.randint(1, 10 ** rng.randint(1, 18))
        if rng.random() < 0.1:
            n = rng.randint(10**18, TOP)
    elif kind == "near":
        top_x = root(TOP, e)
        x = rng.randint(max(1, top_x // 1000), top_x)
        n = x ** e + rng.choice((-1, 0, 1))
        n = min(max(n, 1), TOP)
    else:
        n = TOP if i == 0 else TOP - rng.randint(0, 10**6)
    lines.append(f"{n} {e}")
sys.stdout.write("\n".join(lines) + "\n")
