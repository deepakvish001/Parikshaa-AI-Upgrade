# Args: seed n vmode. Prints one test: n, then the n lamp codes on one line, 0 <= a[i] < 2^30.
# Size note: the stated limits are n <= 2 * 10^5 and a[i] < 2^30, but 2 * 10^5 codes of 10 digits each
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n = 2 * 10^5 use codes below 1000
# (at most 4 bytes each, about 800 KB), the tests with distinct codes stop at n = 1.2 * 10^5 with codes below
# 10^6 (at most 7 bytes each, about 840 KB), and the tests with codes up to 2^30 - 1 stop at n = 75000.
# vmode (the codes):
#   full      - random in 0..2^30 - 1
#   small     - random in 0..999 (with n large there are repeats, so the answer is 0)
#   distinct6 - n different random codes below 10^6
#   dup       - codes drawn from a few random values below 2^30 (repeats: the answer is 0)
#   dup10     - the same with values below 1000
#   equal     - every code is the same random value (the answer is 0)
#   cluster   - every code shares the same random bits 29..12; bits 11..0 are random and different
#   highsplit - half the codes just below 2^29, half just above: the closest numbers 2^29 - 1 and 2^29
#               have the largest possible XOR
#   onedup    - n - 1 different codes below 10^6 and 1 repeat of one of them: the answer is 0
#               (catches dropping repeated codes)
#   pow2      - n different powers of 2 (n <= 30)
#   spread    - n codes spread evenly over 0..2^30 - 1 (a large answer)
#   trap      - codes below 2^30 built so that the pairs with difference 1 have XOR at least 7 while 1 pair
#               with difference 2 has XOR 2 (the answer); catches "closest numbers = smallest XOR"
#   trap6     - the same trap with codes below 10^6
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "full"
rng = random.Random(seed)
F = (1 << 30) - 1


def trap(limit):
    # Multiples of 4 (pairwise XOR at least 4), some of them with a partner 4k + 3 just below
    # (difference 1, XOR at least 7), and 1 pair y, y + 2 with XOR exactly 2.
    m = n - 2
    pairs = m // 3
    singles = m - 2 * pairs
    count = pairs + singles + 1
    bases = rng.sample(range(1, limit // 4 - 1), count)
    y = 4 * bases[0]
    vals = [y, y + 2]
    for b in bases[1:1 + pairs]:
        vals += [4 * b, 4 * b - 1]
    for b in bases[1 + pairs:]:
        vals.append(4 * b)
    assert y + 3 not in vals and len(vals) == n
    rng.shuffle(vals)
    return vals


if vmode == "full":
    a = [rng.randint(0, F) for _ in range(n)]
elif vmode == "small":
    a = [rng.randint(0, 999) for _ in range(n)]
elif vmode == "distinct6":
    a = rng.sample(range(10**6), n)
elif vmode == "onedup":
    a = rng.sample(range(10**6), n - 1)
    a.append(rng.choice(a))
    rng.shuffle(a)
elif vmode == "dup":
    pool = [rng.randint(0, F) for _ in range(max(2, n // 20))]
    a = [rng.choice(pool) for _ in range(n)]
elif vmode == "dup10":
    pool = [rng.randint(0, 999) for _ in range(max(2, n // 20))]
    a = [rng.choice(pool) for _ in range(n)]
elif vmode == "equal":
    a = [rng.randint(0, F)] * n
elif vmode == "cluster":
    top = rng.randint(0, (1 << 18) - 1) << 12
    a = [top | x for x in rng.sample(range(1 << 12), n)]
elif vmode == "highsplit":
    h = n // 2
    below = rng.sample(range(1, 5000), h - 1)
    above = rng.sample(range(1, 5000), n - h - 1)
    a = [(1 << 29) - 1, 1 << 29] + [(1 << 29) - 1 - d for d in below] + [(1 << 29) + d for d in above]
    rng.shuffle(a)
elif vmode == "pow2":
    a = [1 << b for b in rng.sample(range(30), n)]
elif vmode == "spread":
    step = F // (n - 1)
    a = [i * step for i in range(n)]
    rng.shuffle(a)
elif vmode == "trap":
    a = trap(1 << 30)
elif vmode == "trap6":
    a = trap(10**6)
else:
    raise SystemExit("unknown vmode " + vmode)

sys.stdout.write(f"{n}\n{' '.join(map(str, a))}\n")
