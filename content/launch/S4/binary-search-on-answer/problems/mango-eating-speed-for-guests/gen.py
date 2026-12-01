# Args: seed n maxv mode. Prints one test: "n h", then the n crate sizes a[1..n].
# Size: n up to 5 * 10^4 values of up to 10^9 is at most 550 KB, inside the 900 KB cap.
# Modes (every mode keeps n <= h <= 10^9):
#   random - a[i] uniform in 1..maxv, h uniform in n..min(10^9, sum(a))
#   tight  - a[i] uniform in 1..maxv, h = n: every crate gets 1 hour, the answer is max(a)
#   loose  - a[i] uniform in 1..maxv, h = 10^9: the answer is often 1
#   target - a[i] uniform in 1..maxv, a speed s0 is chosen and h = the hours at s0 exactly,
#            so s0 just works (the answer is s0 or a little less)
#   minus  - like target, but h = (hours at s0) - 1, so s0 just fails and the answer is above s0
#   equal  - every a[i] = maxv, h uniform in n..10^9
#   onebig - one crate of maxv at a random place, the rest are 1 or 2
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
CAP = 10**9


def hours(a, s):
    return sum((x + s - 1) // s for x in a)


if mode == "equal":
    a = [maxv] * n
elif mode == "onebig":
    a = [rng.randint(1, 2) for _ in range(n)]
    a[rng.randrange(n)] = maxv
else:
    a = [rng.randint(1, maxv) for _ in range(n)]

if mode == "tight":
    h = n
elif mode == "loose":
    h = CAP
elif mode in ("target", "minus"):
    h = None
    for _ in range(100):
        s0 = rng.randint(2, max(2, max(a)))
        t = hours(a, s0) - (1 if mode == "minus" else 0)
        if n <= t <= CAP:
            h = t
            break
    if h is None:
        h = n
else:
    h = rng.randint(n, max(n, min(CAP, sum(a))))
print(n, h)
print(" ".join(map(str, a)))
