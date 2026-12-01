# Args: seed n maxv mode. Prints one test: "n t", then the n needs a[1..n] in kilos.
# Size: n up to 5 * 10^4 values of up to 10^12 (13 digits) is about 700 KB, inside the 900 KB cap.
# Modes:
#   random - a[i] uniform in 1..maxv, t uniform in n..sum(a) (capped at 10^18)
#   tight  - t = n: every shop gets exactly 1 bag, the answer is max(a)
#   loose  - t = 10^18: the answer is 1
#   target - a size s0 is chosen and t = the bags at s0 exactly, so s0 just works
#   minus  - like target, but t = (bags at s0) - 1, so s0 just fails
#   short  - t = n - 1 (or 1 less than n in general): no size works, the answer is -1
#   huge   - like target, but t is pushed above 2^31 so the bag count does not fit in an int
#   equal  - every a[i] = maxv, t uniform in n..sum(a)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
CAP = 10**18


def bags(a, p):
    return sum((x + p - 1) // p for x in a)


a = [maxv] * n if mode == "equal" else [rng.randint(1, maxv) for _ in range(n)]
if mode == "tight":
    t = n
elif mode == "loose":
    t = CAP
elif mode == "short":
    t = max(1, n - rng.randint(1, 3))
elif mode in ("target", "minus", "huge"):
    t = None
    for _ in range(200):
        top = max(a) if mode != "huge" else min(max(a), sum(a) // (2**31 + 1))
        s0 = rng.randint(2, max(2, top))
        b = bags(a, s0) - (1 if mode == "minus" else 0)
        if n <= b <= CAP and (mode != "huge" or b > 2**31):
            t = b
            break
    if t is None:
        t = n
else:
    t = rng.randint(n, max(n, min(CAP, sum(a))))
print(n, t)
print(" ".join(map(str, a)))
