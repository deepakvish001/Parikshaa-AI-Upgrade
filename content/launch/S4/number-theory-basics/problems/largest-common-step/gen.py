# Args: seed n maxv d mode. Prints one test: "n", then the n token numbers a[1..n].
# Size note: the statement allows n up to 10^5 and a[i] up to 10^18, but 10^5 values of 20 bytes
# would pass the 900 KB test cap. So the tests with n = 10^5 use maxv up to 10^6 (at most 8 bytes per
# value), and the tests with values near 10^18 use n up to 4 * 10^4 (at most 800 KB).
# Modes:
#   random   - every value uniform in 1..maxv (the answer is usually 1)
#   ap       - every value is r + d * k for one remainder r and random k, so the answer is a multiple of d
#              (d = 0 picks a random d)
#   equal    - every value is the same (the answer is -1)
#   firstmax - like ap, but a[1] is the largest value, so every a[i] - a[1] is negative or 0
#   oneoff   - n - 1 equal values and 1 different value at a random place
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv, d = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def ap_values(count, step):
    r = rng.randint(1, min(step, maxv))
    top = (maxv - r) // step
    return [r + step * rng.randint(0, top) for _ in range(count)]


if mode == "equal":
    v = rng.randint(1, maxv)
    a = [v] * n
elif mode == "oneoff":
    v = rng.randint(1, maxv)
    w = v
    while w == v and maxv > 1:
        w = rng.randint(1, maxv)
    a = [v] * n
    a[rng.randrange(n)] = w
elif mode in ("ap", "firstmax"):
    step = d if d > 0 else rng.randint(1, max(1, maxv // 3))
    a = ap_values(n, step)
    if mode == "firstmax":
        top = max(a)
        a.remove(top)
        a = [top] + a
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
