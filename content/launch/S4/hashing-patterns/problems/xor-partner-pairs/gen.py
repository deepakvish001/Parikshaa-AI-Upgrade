# Args: seed n vmax mode. Prints one test: "n x", then the n badge codes on 1 line.
# Size note: the stated limits are n <= 2 * 10^5 and codes below 2^30, but 2 * 10^5 codes of 10 digits
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 keep the codes
# at most 3 digits (vmax 999 or less), and the tests with codes up to 2^30 - 1 stop at 8 * 10^4 codes.
# vmax is the largest code; x is built from codes, so it can be a little above vmax but stays below 2^30.
# mode:
#   rand    - codes uniform in 0..vmax, x = the xor of 2 random codes (so some pairs exist)
#   pairs   - codes from a small pool, x = the xor of 2 pool codes (many pairs)
#   zero    - x = 0, codes from a small pool (pairs are equal codes; catches pairing a code with itself)
#   same    - x = 0 and every code is the same: the most pairs, n * (n - 1) / 2
#   half    - codes are mostly u or u xor x, plus a few random codes (about (n / 2)^2 pairs)
#   nomatch - x has a bit that no code has, so the answer is 0 (use vmax below 2^29)
import random
import sys

args = sys.stdin.readline().split()
seed, n, vmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)
TOP = (1 << 30) - 1

if mode == "rand":
    a = [rng.randint(0, vmax) for _ in range(n)]
    i = rng.randrange(n)
    j = rng.randrange(n - 1) if n > 1 else 0
    if n > 1 and j >= i:
        j += 1
    x = a[i] ^ a[j]
elif mode == "pairs":
    pool = [rng.randint(0, vmax) for _ in range(rng.randint(2, 10))]
    a = [rng.choice(pool) for _ in range(n)]
    x = rng.choice(pool) ^ rng.choice(pool)
    if x == 0 and len(set(pool)) > 1:
        p, q = rng.sample(sorted(set(pool)), 2)
        x = p ^ q
elif mode == "zero":
    pool = [rng.randint(0, vmax) for _ in range(rng.randint(1, 8))]
    a = [rng.choice(pool) for _ in range(n)]
    x = 0
elif mode == "same":
    v = rng.randint(0, vmax)
    a = [v] * n
    x = 0
elif mode == "half":
    u = rng.randint(0, vmax)
    w = rng.randint(0, vmax)
    while w == u:
        w = rng.randint(0, vmax)
    x = u ^ w
    a = [u if rng.random() < 0.5 else w for _ in range(n)]
    for _ in range(n // 20):
        a[rng.randrange(n)] = rng.randint(0, vmax)
elif mode == "nomatch":
    a = [rng.randint(0, vmax) for _ in range(n)]
    x = (vmax.bit_length() and (1 << vmax.bit_length())) | rng.randint(0, vmax)
    x = min(x, TOP)
else:
    raise SystemExit("unknown mode " + mode)

assert 0 <= x <= TOP and all(0 <= v <= TOP for v in a)
sys.stdout.write(f"{n} {x}\n" + " ".join(map(str, a)) + "\n")
