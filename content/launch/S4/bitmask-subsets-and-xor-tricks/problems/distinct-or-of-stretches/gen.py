# Args: seed n vmode. Prints one test: n, then the n day codes on one line, 0 <= a[i] < 2^30.
# Size note: the stated limits are n <= 2 * 10^5 and a[i] < 2^30, but 2 * 10^5 codes of 10 digits each
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n = 2 * 10^5 use codes below 1024
# (at most 4 bytes each, about 800 KB), the tests with 1 bit per day out of all 30 stop at n = 1.4 * 10^5
# (about 830 KB), and the tests with random codes up to 2^30 - 1 stop at n = 75000.
# vmode (the codes):
#   full     - random in 0..2^30 - 1 (the ORs fill up fast: few different ORs per day)
#   small    - random in 0..1023
#   tiny     - random in 0..15
#   single   - each day exactly 1 random bit out of bits 0..29 (many different ORs)
#   single10 - each day exactly 1 random bit out of bits 0..9
#   sparse   - each day 0 with chance 1/2, else 1 random bit out of 0..29: a day that adds nothing is
#              often followed by a day that adds a bit (catches "stop when the OR stops changing")
#   sparse10 - the same with bits 0..9
#   zeros    - mostly 0, with a rare random bit (0 is a real OR, and long runs add nothing)
#   rare     - codes that each appear only once as a 1-day stretch: a[i] = 2^b with b rising, so the
#              OR of 2 or more days always has 2 or more bits (catches forgetting the 1-day stretch)
#   cycle    - a[i] = 2^(i mod 30): the ORs are runs of neighbouring bits, many repeated across days
#   equal    - every day the same random code (the answer is 1)
#   allzero  - every day 0 (the answer is 1: the OR 0)
#   skew     - 1 bit per day, low bits much more common than high bits
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "full"
rng = random.Random(seed)
F = (1 << 30) - 1

if vmode == "full":
    a = [rng.randint(0, F) for _ in range(n)]
elif vmode == "small":
    a = [rng.randint(0, 1023) for _ in range(n)]
elif vmode == "tiny":
    a = [rng.randint(0, 15) for _ in range(n)]
elif vmode == "single":
    a = [1 << rng.randrange(30) for _ in range(n)]
elif vmode == "single10":
    a = [1 << rng.randrange(10) for _ in range(n)]
elif vmode == "sparse":
    a = [0 if rng.random() < 0.5 else 1 << rng.randrange(30) for _ in range(n)]
elif vmode == "sparse10":
    a = [0 if rng.random() < 0.5 else 1 << rng.randrange(10) for _ in range(n)]
elif vmode == "zeros":
    a = [1 << rng.randrange(30) if rng.random() < 0.05 else 0 for _ in range(n)]
elif vmode == "rare":
    a = [1 << (i % 30) for i in range(n)]
    for i in range(0, n - 1, 2):
        if rng.random() < 0.5:
            a[i] |= a[i + 1]
elif vmode == "cycle":
    a = [1 << (i % 30) for i in range(n)]
elif vmode == "equal":
    a = [rng.randint(0, F)] * n
elif vmode == "allzero":
    a = [0] * n
elif vmode == "skew":
    a = [1 << min(29, int(rng.expovariate(0.12))) for _ in range(n)]
else:
    raise SystemExit("unknown vmode " + vmode)

sys.stdout.write(f"{n}\n{' '.join(map(str, a))}\n")
