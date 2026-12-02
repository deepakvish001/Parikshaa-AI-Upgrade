# Args: seed n vmode. Prints one test: n, then the n topic masks on one line, 0 <= a[i] < 2^30.
# Size note: the stated limits are n <= 2 * 10^5 and a[i] < 2^30, but 2 * 10^5 masks of 10 digits each would
# be about 2.2 MB, far over the 900 KB input cap. So the tests with n = 2 * 10^5 use short masks (below 1000
# or below 1024: at most 4 bytes each, about 800 KB), and the tests with masks up to 2^30 - 1 stop at
# n = 75000 (at most 11 bytes each, under 830 KB).
# vmode (the masks):
#   tiny   - random in 0..15
#   small  - random in 0..999
#   full   - random in 0..2^30 - 1
#   equal  - every mask is the same random value (every pair is best: n(n - 1)/2 pairs)
#   equal10 - every mask is the same random value below 1024
#   eqmax  - every mask is 2^30 - 1
#   zeros  - every mask is 0 (the best AND is 0 and every pair reaches it)
#   single - every mask has exactly 1 random bit set (in 0..29)
#   single10 - every mask has exactly 1 random bit set (in 0..9)
#   trap   - the 2 largest masks share no bit, while many smaller masks share high bits
#   trap10 - the same trap with masks below 1024
#   dup    - masks drawn from a few random values (many ties)
#   dup10  - the same below 1024
#   dense  - masks with most of the top bits set (many candidates survive every bit)
#   onebig - one mask is 2^30 - 1, the rest are random below 2^29 (the largest value has no partner)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "full"
rng = random.Random(seed)
F = (1 << 30) - 1

if vmode == "tiny":
    a = [rng.randint(0, 15) for _ in range(n)]
elif vmode == "small":
    a = [rng.randint(0, 999) for _ in range(n)]
elif vmode == "full":
    a = [rng.randint(0, F) for _ in range(n)]
elif vmode == "equal":
    v = rng.randint(0, F)
    a = [v] * n
elif vmode == "equal10":
    v = rng.randint(0, 1023)
    a = [v] * n
elif vmode == "eqmax":
    a = [F] * n
elif vmode == "zeros":
    a = [0] * n
elif vmode in ("single", "single10"):
    top = 29 if vmode == "single" else 9
    a = [1 << rng.randint(0, top) for _ in range(n)]
elif vmode in ("trap", "trap10"):
    top = 29 if vmode == "trap" else 9
    # 2 largest: 2^top and 2^(top - 1) + (2^(top - 2) - 1), they share no bit; the rest have bit top - 2
    # and top - 3 set and random lower bits, so a pair of them beats the 2 largest.
    big1 = 1 << top
    big2 = (1 << (top - 1)) | ((1 << (top - 4)) - 1)
    rest = [(1 << (top - 2)) | (1 << (top - 3)) | rng.randint(0, (1 << (top - 3)) - 1) for _ in range(max(0, n - 2))]
    a = rest + [big1, big2][:n]
    rng.shuffle(a)
elif vmode in ("dup", "dup10"):
    hi = F if vmode == "dup" else 1023
    vals = [rng.randint(0, hi) for _ in range(rng.randint(1, 6))]
    a = [rng.choice(vals) for _ in range(n)]
elif vmode == "dense":
    a = [F ^ (rng.getrandbits(30) & rng.getrandbits(30) & rng.getrandbits(30)) for _ in range(n)]
elif vmode == "onebig":
    a = [rng.randint(0, (1 << 29) - 1) for _ in range(n - 1)] + [F]
    rng.shuffle(a)
else:
    raise SystemExit("unknown vmode " + vmode)
sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
