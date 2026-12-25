# Args: seed n mode. Prints one test: n, then the n raider strengths r[1..n], then the n defender strengths d[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and strengths up to 10^9, but 2 lines of 2 * 10^5 ten-digit
# numbers would be about 4.4 MB, far over the 900 KB input cap. So the tests with n = 2 * 10^5 use 1-digit
# strengths, the tests with n = 10^5 use strengths up to 999, and the tests with strengths up to 10^9 stop at
# n = 38000 (about 840 KB).
# mode:
#   big      - both teams uniform in 1..10^9
#   small    - both teams uniform in 1..999
#   digit    - both teams uniform in 1..9 (many equal strengths: ties do not win)
#   tiny     - both teams uniform in 1..4 (for small n: lots of ties)
#   equal    - the defenders are the raiders, shuffled (every pairing by rank is a tie)
#   stronger - our raiders 5..9, their defenders 1..4 (we win every match)
#   weaker   - our raiders 1..4, their defenders 5..9 (we win nothing)
#   shift    - each defender is a raider's strength + 1, except a few very strong defenders: pairing by
#              rank loses almost every match, while the right greedy wins most of them
#   bait     - a few very weak defenders and many defenders just below our strong raiders: catches spending
#              our strongest raiders on the weakest defenders
#   lengths  - strengths with different numbers of digits (catches sorting them as text)
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
rng = random.Random(seed)
M = 10**9
big_values = n <= 40000
mid_values = n <= 100000


def strength(lo_small=1, hi_small=9):
    if big_values:
        return rng.randint(1, M)
    if mid_values:
        return rng.randint(1, 999)
    return rng.randint(lo_small, hi_small)


if mode == "big":
    r = [rng.randint(1, M) for _ in range(n)]
    d = [rng.randint(1, M) for _ in range(n)]
elif mode == "small":
    r = [rng.randint(1, 999) for _ in range(n)]
    d = [rng.randint(1, 999) for _ in range(n)]
elif mode == "digit":
    r = [rng.randint(1, 9) for _ in range(n)]
    d = [rng.randint(1, 9) for _ in range(n)]
elif mode == "tiny":
    r = [rng.randint(1, 4) for _ in range(n)]
    d = [rng.randint(1, 4) for _ in range(n)]
elif mode == "equal":
    hi = M if big_values else (999 if mid_values else 9)
    r = [rng.randint(1, hi) for _ in range(n)]
    d = r[:]
    rng.shuffle(d)
elif mode == "stronger":
    r = [rng.randint(5, 9) for _ in range(n)]
    d = [rng.randint(1, 4) for _ in range(n)]
elif mode == "weaker":
    r = [rng.randint(1, 4) for _ in range(n)]
    d = [rng.randint(5, 9) for _ in range(n)]
elif mode == "shift":
    hi = M - 1 if big_values else (998 if mid_values else 8)
    r = [rng.randint(1, hi) for _ in range(n)]
    d = [x + 1 for x in r]
    for _ in range(max(1, n // 50)):
        d[rng.randrange(n)] = hi + 1
    rng.shuffle(d)
elif mode == "bait":
    hi = M if big_values else (999 if mid_values else 9)
    r = [rng.randint(hi // 2 + 1, hi) for _ in range(n)]
    k = max(1, n // 10)
    d = [rng.randint(1, max(1, hi // 10)) for _ in range(k)] + [max(1, x - 1) for x in r[: n - k]]
    rng.shuffle(d)
elif mode == "lengths":
    top = 9 if big_values else (3 if mid_values else 1)

    def mixed():
        if top == 1:
            return rng.choice([2, 3, 9, 10])
        k = rng.randint(1, top)
        return rng.randint(10 ** (k - 1), 10**k - 1)

    r = [mixed() for _ in range(n)]
    d = [mixed() for _ in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

rng.shuffle(r)
sys.stdout.write(f"{n}\n" + " ".join(map(str, r)) + "\n" + " ".join(map(str, d)) + "\n")
