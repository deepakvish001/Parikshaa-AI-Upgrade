# Args: seed n k mode p. Prints one test: "n k", then the n house numbers in delivery order.
# Size note: the stated limits are n <= 2 * 10^5 and |a[i]| <= 10^6, but 2 * 10^5 numbers of up to
# 8 characters would be about 1.8 MB, over the 900 KB input cap. So the tests with n near 2 * 10^5
# use house numbers from -99 to 99 (modes rand/neg/even/odd/runs), and the tests with numbers up to
# 10^6 in size (mode big) stop at 9 * 10^4 deliveries.
# mode (the house numbers), p = the percent of odd numbers where it applies:
#   rand  - each number odd with chance p%, uniform in -99..99 with that parity
#   neg   - like rand, but every number is negative (west of the chowk)
#   big   - like rand, numbers in -10^6..10^6
#   even  - every number even (k = 0 makes every stretch count)
#   odd   - every number odd, both signs
#   runs  - runs of 1..15 numbers of one parity, the parity of a run odd with chance p%
#   fewodd - exactly p odd numbers (p is a count here) at random places, the rest even: long even
#            stretches on both sides of every odd house, each of which multiplies the count
# k: a number, or "all" (the number of odd houses), "over" (one more, capped at n), "half",
# "rand" (uniform in 0..number of odd houses), "few" (uniform in 0..5)
import random
import sys

args = sys.stdin.readline().split()
seed, n, karg, mode = int(args[0]), int(args[1]), args[2], args[3]
p = int(args[4]) if len(args) > 4 else 50
rng = random.Random(seed)


def num(odd, lo, hi):
    while True:
        v = rng.randint(lo, hi)
        if (v % 2 != 0) == odd:
            return v


if mode == "rand":
    a = [num(rng.random() * 100 < p, -99, 99) for _ in range(n)]
elif mode == "neg":
    a = [num(rng.random() * 100 < p, -99, -1) for _ in range(n)]
elif mode == "big":
    a = [num(rng.random() * 100 < p, -10**6, 10**6) for _ in range(n)]
elif mode == "even":
    a = [num(False, -99, 99) for _ in range(n)]
elif mode == "odd":
    a = [num(True, -99, 99) for _ in range(n)]
elif mode == "runs":
    a = []
    while len(a) < n:
        o = rng.random() * 100 < p
        a += [num(o, -99, 99) for _ in range(rng.randint(1, 15))]
    a = a[:n]
elif mode == "fewodd":
    a = [num(False, -99, 99) for _ in range(n)]
    for pos in rng.sample(range(n), p):
        a[pos] = num(True, -99, 99)
else:
    raise SystemExit("unknown mode " + mode)

m = sum(1 for v in a if v % 2 != 0)
if karg == "all":
    k = m
elif karg == "over":
    k = min(n, m + 1)
elif karg == "half":
    k = m // 2
elif karg == "rand":
    k = rng.randint(0, m)
elif karg == "few":
    k = min(m, rng.randint(0, 5))
else:
    k = int(karg)
sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, a)) + "\n")
