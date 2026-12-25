# Args: seed n m omode. Prints one test: "n m", then m lines "l r" (1 <= l <= r <= n).
# Size note: the stated limits are n <= 2 * 10^5 and m <= 2 * 10^5, and a seat can end with up to
# m * n = 4 * 10^10 laddoos. A test at both limits would be far over the 900 KB cap (the m lines of
# input, and n numbers of 11 digits in the output). So the test with n = 2 * 10^5 uses short rounds
# (small totals, short output), the test with m = 2 * 10^5 uses a tiny n (short input lines), and the
# largest tests stop near n = 8 * 10^4 and m = 1.1 * 10^5 with l of 1 digit.
# omode (the rounds):
#   rand   - l <= r uniform
#   short  - r - l < 5
#   single - l = r (each round gives 1 laddoo to 1 seat)
#   full   - every round is 1 n
#   wide   - l in 1..9, r in the last tenth of the row: long rounds with short input lines
#            (the most work for a seat-by-seat walk, and totals far past 2^31 - 1)
#   tail   - r = n: the clean-up lands on n + 1 and n + 2, past the last seat
#   front  - every round ends in the first half: the seats after r must stay at 0
#   long   - r - l + 1 >= n / 2
#   repeat - 40 different long rounds, each given again and again (a set of rounds would drop repeats)
#   cuts   - every round starts at a cut c and ends just before another cut, from 30 cuts: many rounds
#            put their marks on the same index, so a mark written with = instead of += is lost
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
omode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)


if omode == "repeat":
    pool = [(rng.randint(1, max(1, n // 10)), rng.randint(max(1, n // 2), n)) for _ in range(40)]
    pool = [(min(a, b), max(a, b)) for a, b in pool]
if omode == "cuts":
    pts = sorted(rng.sample(range(1, n + 2), min(30, n + 1)))


def one():
    if omode == "repeat":
        return rng.choice(pool)
    if omode == "cuts":
        a, b = sorted(rng.sample(pts, 2))
        return a, b - 1
    if omode == "short":
        l = rng.randint(1, n)
        return l, min(n, l + rng.randint(0, 4))
    if omode == "single":
        x = rng.randint(1, n)
        return x, x
    if omode == "full":
        return 1, n
    if omode == "wide":
        return rng.randint(1, min(9, n)), rng.randint(max(1, n - n // 10), n)
    if omode == "tail":
        return rng.randint(1, n), n
    if omode == "front":
        h = max(1, n // 2)
        a, b = rng.randint(1, h), rng.randint(1, h)
        return min(a, b), max(a, b)
    if omode == "long":
        size = rng.randint((n + 1) // 2, n)
        l = rng.randint(1, n - size + 1)
        return l, l + size - 1
    a, b = rng.randint(1, n), rng.randint(1, n)
    return min(a, b), max(a, b)


lines = [f"{n} {m}"]
for _ in range(m):
    l, r = one()
    lines.append(f"{l} {r}")
sys.stdout.write("\n".join(lines) + "\n")
