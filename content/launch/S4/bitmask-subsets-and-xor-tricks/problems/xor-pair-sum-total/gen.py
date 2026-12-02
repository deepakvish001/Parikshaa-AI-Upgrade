# Args: seed n vmode. Prints one test: "n", then the n locker codes on 1 line.
# Size note: the stated limits are n <= 1.5 * 10^5 and codes below 2^30, but 1.5 * 10^5 codes of
# 10 digits would be about 1.6 MB, far over the 900 KB input cap. So the tests with n = 1.5 * 10^5
# use codes below 2^13 (vmode small) or 0..3 (tiny), the tests with full 30-bit codes stop at
# 7 * 10^4 codes, and the largest answer (vmode half) uses 1.2 * 10^5 codes that are 0 or 2^30 - 1.
# vmode (the codes):
#   rand   - random in 0..2^30 - 1
#   small  - random in 0..2^13 - 1 (every low bit is in about half of the codes)
#   tiny   - random in 0..3
#   half   - half the codes are 0 and half are 2^30 - 1, shuffled (the largest answer)
#   equal  - every code is the same (the answer is 0)
#   top    - every code is 0 or 2^29 (only the highest bit)
#   pow    - every code is a random power of 2
#   few    - random 30-bit codes, but only 1 code has bit 29
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)
FULL = (1 << 30) - 1

if vmode == "rand":
    a = [rng.randint(0, FULL) for _ in range(n)]
elif vmode == "small":
    a = [rng.randint(0, (1 << 13) - 1) for _ in range(n)]
elif vmode == "tiny":
    a = [rng.randint(0, 3) for _ in range(n)]
elif vmode == "half":
    a = [0] * (n // 2) + [FULL] * (n - n // 2)
    rng.shuffle(a)
elif vmode == "equal":
    a = [rng.randint(0, FULL)] * n
elif vmode == "top":
    a = [rng.choice([0, 1 << 29]) for _ in range(n)]
elif vmode == "pow":
    a = [1 << rng.randint(0, 29) for _ in range(n)]
elif vmode == "few":
    a = [rng.randint(0, (1 << 29) - 1) for _ in range(n)]
    a[rng.randrange(n)] |= 1 << 29
else:
    raise SystemExit("unknown vmode " + vmode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
