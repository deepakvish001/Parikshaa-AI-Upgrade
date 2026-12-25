# Args: seed n k t mode [V]. Prints one test: "n k t", then the n readings a[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and |a[i]| <= 10^9, but 2 * 10^5 readings of 11 or
# 12 characters are far over the 900 KB input cap. So the tests with n near 2 * 10^5 use readings of at
# most 3 digits, the slow-idea tests use about 1.35 * 10^5 readings of at most 5 digits, and the tests
# with readings near 10^9 have fewer readings.
# V is the largest size of a reading (default 10^9).
# mode:
#   rand      - readings uniform in -V..V (echoes usually come early)
#   pos       - readings uniform in 0..V
#   noecho    - no echo at all: readings in -V..V built from "slots" more than t apart, and any k + 1
#               readings in a row use different slots (needs (min(n, k + 1) - 1) * (t + 1) < 2V + 1)
#   noechopos - the same with readings in 0..V
#   plantk    - noecho, then 1 echo planted exactly k readings back, at a j in the second half
#   plantend  - noechopos, then 1 echo planted at j = n, at a random distance up to k
#   plantfar  - noecho, then a reading at j equal to a reading k + 1 back (too far): still no echo
#               within k unless another one is close (catches a missing window check)
#   tie       - 1 echo where the last reading is close to 2 earlier ones: the latest of them wins
#               (needs t >= 1; catches taking the earliest i)
#   exact     - noecho, then 1 echo planted with a difference of exactly t (catches < t and a search
#               that looks only in its own bucket)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, t = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "rand"
V = int(args[5]) if len(args) > 5 else 10**9
rng = random.Random(seed)
LIM = 10**9


def noecho(lo, hi):
    m = min(n, k + 1)
    span = hi - lo + 1
    if (m - 1) * (t + 1) + 1 > span:
        raise SystemExit(f"cannot place {m} slots {t + 1} apart in {span} values")
    gmax = (span - 1 - (m - 1) * (t + 1)) // m
    g = rng.randint(0, gmax)
    s = t + 1 + g
    extra = span - 1 - ((m - 1) * s + g)
    base = lo + rng.randint(0, extra)
    order = list(range(m))
    rng.shuffle(order)
    a = []
    for j in range(n):
        slot = order[j % m]
        a.append(base + slot * s + rng.randint(0, g))
    return a


def clamp(v):
    return max(-LIM, min(LIM, v))


if mode == "rand":
    a = [rng.randint(-V, V) for _ in range(n)]
elif mode == "pos":
    a = [rng.randint(0, V) for _ in range(n)]
elif mode == "noecho":
    a = noecho(-V, V)
elif mode == "noechopos":
    a = noecho(0, V)
elif mode in ("plantk", "plantend", "plantfar"):
    a = noecho(0, V) if mode == "plantend" else noecho(-V, V)
    if mode == "plantend":
        j = n - 1
        d = rng.randint(1, min(k, n - 1))
    elif mode == "plantk":
        j = rng.randint(max(k, n // 2), n - 1)
        d = k
    else:
        j = rng.randint(max(k + 1, n // 2), n - 1)
        d = k + 1
    if j - d >= 0:
        if mode == "plantfar":
            a[j] = a[j - d]
        else:
            a[j] = clamp(a[j - d] + rng.randint(-t, t))
elif mode == "tie":
    m = min(n, k + 1)
    order = list(range(m))
    rng.shuffle(order)
    base = rng.randint(-V, V - m * (t + 1))
    a = [base + order[j % m] * (t + 1) for j in range(n)]
    j = rng.randint(n // 2, n - 1)
    where = {a[i]: i for i in range(max(0, j - k), j)}
    pairs = [v for v in sorted(where) if v + t + 1 in where]
    v = rng.choice(pairs)
    a[j] = v + rng.randint(1, t)
elif mode == "exact":
    a = noecho(-V, V)
    j = rng.randint(n // 2, n - 1)
    d = rng.randint(1, min(k, j))
    v = a[j - d]
    a[j] = v + t if v + t <= LIM else v - t
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n} {k} {t}\n" + " ".join(map(str, a)) + "\n")
