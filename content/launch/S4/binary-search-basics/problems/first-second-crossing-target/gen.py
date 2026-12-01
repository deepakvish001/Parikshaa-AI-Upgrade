# Args: seed a b q maxT mode. Prints one test: "a b q", then q lines with 1 target T each, 0 <= T <= maxT <= 10^18.
# If a or b is given as 0, it is drawn at random from 1..10^9 instead.
# Size: a target takes at most 20 bytes with its newline, so q = 4 * 10^4 is at most 800 KB.
# Modes:
#   random - T uniform in 0..maxT
#   exact  - T = f(t) = a t^2 + b t for a random t: the train reaches the post exactly at a whole second
#   near   - T = f(t) - 1, f(t) or f(t) + 1: the answer changes right there
#   small  - T in 0..1000, with 0 common
#   top    - T in maxT - 10^6 .. maxT
import random
import sys

args = sys.stdin.readline().split()
seed, a, b, q, maxT = (int(v) for v in args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if a == 0:
    a = rng.randint(1, 10**9)
if b == 0:
    b = rng.randint(1, 10**9)


def f(t):
    return a * t * t + b * t


lo, hi = 0, 10**9  # largest t with f(t) <= maxT
while lo < hi:
    mid = (lo + hi + 1) // 2
    if f(mid) <= maxT:
        lo = mid
    else:
        hi = mid - 1
tmax = lo


def one():
    if mode == "exact":
        return f(rng.randint(0, tmax))
    if mode == "near":
        return max(0, min(maxT, f(rng.randint(0, tmax)) + rng.choice([-1, 0, 1])))
    if mode == "small":
        return 0 if rng.random() < 0.1 else rng.randint(0, min(1000, maxT))
    if mode == "top":
        return rng.randint(max(0, maxT - 10**6), maxT)
    return rng.randint(0, maxT)


ts = [one() for _ in range(q)]
print(a, b, q)
print("\n".join(map(str, ts)))
