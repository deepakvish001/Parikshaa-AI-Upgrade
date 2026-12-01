# Args: seed n m lo hi mode. Prints one test: "n m", the n times of route A, the m times of route B,
# each list sorted from earliest to latest.
# Size note: the stated limits are n, m <= 10^5 and times up to 10^9, but 2 * 10^5 times of 10 digits
# would be over the 900 KB input cap. So the tests with n = m = 10^5 use times of at most 3 digits
# (hi <= 999), and the tests with times near 10^9 stop at about 3.5 * 10^4 buses per route.
# mode (all times in lo..hi):
#   rand    - both lists uniform in lo..hi
#   parity  - route A at even times, route B at odd times: the 2 lists never share a time
#   apart   - route A in the lower part, route B in the upper part: the answer is B's first minus A's last
#   apartb  - the same with the routes swapped (B entirely before A)
#   pred    - B is A's times shifted by +d or -d (d in 1..9), many below: the closest partner is often the
#             B bus just before an A bus (catches looking only at the next B bus)
#   dup     - few different times, many repeats in both lists
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3]), int(args[4])
mode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)


def evens(cnt, x, y):
    return [2 * rng.randint((x + 1) // 2, y // 2) for _ in range(cnt)]


if mode == "rand":
    a = [rng.randint(lo, hi) for _ in range(n)]
    b = [rng.randint(lo, hi) for _ in range(m)]
elif mode == "parity":
    a = evens(n, lo, hi)
    b = [x + 1 for x in evens(m, lo, hi - 1)]
elif mode == "apart" or mode == "apartb":
    mid = lo + (hi - lo) * 2 // 5
    top = lo + (hi - lo) * 3 // 5
    a = [rng.randint(lo, mid) for _ in range(n)]
    b = [rng.randint(top, hi) for _ in range(m)]
    if mode == "apartb":
        a = [rng.randint(top, hi) for _ in range(n)]
        b = [rng.randint(lo, mid) for _ in range(m)]
elif mode == "pred":
    a = [rng.randint(lo + 10, hi - 10) for _ in range(n)]
    base = [rng.choice(a) for _ in range(m)]
    b = [x - rng.randint(1, 9) if rng.random() < 0.8 else x + rng.randint(1, 9) for x in base]
elif mode == "dup":
    pool = [rng.randint(lo, hi) for _ in range(6)]
    a = [rng.choice(pool[:3]) for _ in range(n)]
    b = [rng.choice(pool[3:]) for _ in range(m)]
else:
    raise SystemExit("unknown mode " + mode)

a.sort()
b.sort()
sys.stdout.write(f"{n} {m}\n" + " ".join(map(str, a)) + "\n" + " ".join(map(str, b)) + "\n")
