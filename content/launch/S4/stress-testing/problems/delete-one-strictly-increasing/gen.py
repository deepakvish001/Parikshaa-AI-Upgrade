# Args: seed n mode [vals]. Prints one test: "n", then the n odometer readings a[1..n].
# Size note: n <= 10^5 and a[i] <= 10^9, but 10^5 numbers of 10 digits would be about 1.1 MB, over
# the 900 KB input cap. So with vals = small (the default) the line climbs from a small start in steps
# of 1 to 3, which keeps every number below 4 * 10^5; vals = big starts near 10^9 - 3n, and the tests
# that use it stop at 7 * 10^4 readings.
# mode (p is a random inner position, 0-based):
#   inc     - strictly increasing (answer YES 1)
#   later   - a[p] drops to at most a[p - 2]: only removing p works
#   earlier - a[p] jumps above a[p + 1] and a[p + 2]: only removing p works, where p is the earlier
#             reading of the bad place
#   both    - a[p + 1] = a[p]: both removals work, the smaller position p + 1 is the answer
#   drop    - 2 increasing halves, the second one lower: 1 bad place, but no removal works (NO)
#   two     - 2 separate bad places far apart (NO)
#   first   - a[0] is larger than a[1] and a[2]: only removing position 1 works
#   last    - a[n - 1] is at most a[n - 3]: only removing position n works
#   late    - like later, with p in the last 5 readings (every removal before p is tried in vain)
#   twolate - 2 bad places in the last 5 readings (NO, after every removal is tried in vain)
#   rand    - n random values in 1..max(2, n // 2)
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
vals = args[3] if len(args) > 3 else "small"
rng = random.Random(seed)


def climb(m, start):
    out, v = [], start
    for _ in range(m):
        out.append(v)
        v += rng.randint(1, 3)
    return out


start = 10**9 - 3 * n if vals == "big" else rng.randint(1, 50)
a = climb(n, start)

def inner(low, high):
    return rng.randint(low, high)


if mode == "inc":
    pass
elif mode == "later":
    p = inner(2, n - 2)
    a[p] = a[p - 2] - rng.randint(0, 1) if a[p - 2] > 1 else a[p - 2]
elif mode == "earlier":
    p = inner(1, n - 3)
    a[p] = a[p + 2] + rng.randint(0, 5)
elif mode == "both":
    p = inner(1, n - 3)
    a[p + 1] = a[p]
elif mode == "drop":
    h = inner(2, n - 2)
    shift = a[h] - a[0] + rng.randint(4, 8)
    a = a[:h] + [x - shift for x in a[h:]]
    m = min(a)
    if m < 1:
        a = [x - m + 1 for x in a]
elif mode == "two":
    p = inner(2, n // 2 - 1)
    q = inner(n // 2 + 2, n - 2)
    a[p] = a[p - 2]
    a[q] = a[q - 2]
elif mode == "first":
    a[0] = a[2] + rng.randint(0, 5)
elif mode == "last":
    a[n - 1] = a[n - 3] - rng.randint(0, 1) if a[n - 3] > 1 else a[n - 3]
elif mode == "late":
    p = inner(max(2, n - 5), n - 2)
    a[p] = a[p - 2]
elif mode == "twolate":
    p = n - 4
    a[p] = a[p - 2]
    a[n - 1] = a[n - 3]
elif mode == "rand":
    a = [rng.randint(1, max(2, n // 2)) for _ in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

assert all(1 <= x <= 10**9 for x in a)
sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
