# Args: seed n vmax mode. Prints one test: n, then the n coupon values on 1 line.
# Size note: the stated limits are n <= 2 * 10^5 and values up to 2 * 10^9. 2 * 10^5 values of
# 10 digits would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near
# 2 * 10^5 use values below 1000 (vmax = 999), and the tests with 10-digit values have
# n <= 7 * 10^4.
# mode:
#   rand    - random values in 1..vmax
#   top     - random values in vmax - 10^6 .. vmax (large sums; with vmax = 2 * 10^9 they pass 2^31 - 1)
#   unique  - every value has its own digit sum (no pair: the answer is -1); n <= number of sums
#   lonebig - random values, plus 1 largest value whose digit sum nobody else has
#             (catches pairing a value with itself)
#   rising  - inside every digit-sum class the values come in increasing order
#             (catches keeping the first value of a class instead of the largest)
#   same    - every value equals vmax
#   twin    - the largest value comes twice and is the winning pair; every other value is below half of
#             it (catches asking for 2 different values, or keeping only distinct values)
import random
import sys

args = sys.stdin.readline().split()
seed, n, vmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)


def ds(x):
    return sum(map(int, str(x)))


if mode == "rand":
    a = [rng.randint(1, vmax) for _ in range(n)]
elif mode == "top":
    a = [rng.randint(max(1, vmax - 10**6), vmax) for _ in range(n)]
elif mode == "unique":
    by_sum = {}
    tries = 0
    while len(by_sum) < n and tries < 10**6:
        x = rng.randint(1, vmax)
        by_sum.setdefault(ds(x), x)
        tries += 1
    a = list(by_sum.values())
    rng.shuffle(a)
elif mode == "lonebig":
    big = vmax
    while True:
        a = [rng.randint(1, vmax // 2) for _ in range(n - 1)]
        sums = {ds(x) for x in a}
        cand = [x for x in range(vmax, max(0, vmax - 10**5), -1) if ds(x) not in sums]
        if cand:
            big = cand[0]
            break
        vmax -= 1
    a.insert(rng.randrange(n), big)
elif mode == "rising":
    a = [rng.randint(1, vmax) for _ in range(n)]
    groups = {}
    for i, x in enumerate(a):
        groups.setdefault(ds(x), []).append(i)
    for idx in groups.values():
        vals = sorted(a[i] for i in idx)
        for i, v in zip(idx, vals):
            a[i] = v
elif mode == "twin":
    a = [rng.randint(1, vmax // 2) for _ in range(n - 2)]
    for _ in range(2):
        a.insert(rng.randrange(len(a) + 1), vmax)
elif mode == "same":
    a = [vmax] * n
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{len(a)}\n" + " ".join(map(str, a)) + "\n")
