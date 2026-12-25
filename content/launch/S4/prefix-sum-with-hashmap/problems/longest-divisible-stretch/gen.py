# Args: seed n vmode k. Prints one test: "n k", then the n values a[1..n].
# k is given directly (1..10^9), or "r" for a random k in 2..10^9.
# Size note: the stated limits are n <= 2 * 10^5 and |a[i]| <= 10^9, but 2 * 10^5 values of 11 bytes
# are far over the 900 KB input cap. So the tests with n near 2 * 10^5 use short values (vmode digit,
# neg, pos, zero, small, multk with a small k), and the tests with values near 10^9 stop at about
# 7 * 10^4 days.
# vmode (the values):
#   digit - random in -9..9
#   small - random in -3..3
#   neg   - random in -9..-1 (every prefix is negative)
#   pos   - random in 1..9 (with a huge k every prefix has its own remainder: the answer is 0)
#   zero  - every value is 0 (the whole list counts: the answer is n)
#   big   - random in -10^9..10^9
#   multk - random multiple of k in -3k..3k (the whole list counts)
#   near  - random in -2k..2k, so prefixes cross 0 often
#   long  - values near 10^9, k < 10^8, and one long stretch (about 90% of n) made divisible by k:
#           the prefix totals pass 2^31 at once (catches a 32-bit prefix sum or 32-bit values added)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "digit"
karg = args[3] if len(args) > 3 else "r"
rng = random.Random(seed)
B = 10**9
k = rng.randint(2, B) if karg == "r" else int(karg)

if vmode == "digit":
    a = [rng.randint(-9, 9) for _ in range(n)]
elif vmode == "small":
    a = [rng.randint(-3, 3) for _ in range(n)]
elif vmode == "neg":
    a = [rng.randint(-9, -1) for _ in range(n)]
elif vmode == "pos":
    a = [rng.randint(1, 9) for _ in range(n)]
elif vmode == "zero":
    a = [0] * n
elif vmode == "big":
    a = [rng.randint(-B, B) for _ in range(n)]
elif vmode == "multk":
    a = [k * rng.randint(-3, 3) for _ in range(n)]
elif vmode == "near":
    a = [rng.randint(-2 * k, 2 * k) for _ in range(n)]
elif vmode == "long":
    a = [rng.randint(9 * 10**8, B) for _ in range(n)]
    l, r = n // 20, n - 1 - n // 20
    a[r] = 9 * 10**8
    a[r] -= sum(a[l:r + 1]) % k
else:
    raise SystemExit("unknown vmode " + vmode)

assert all(-B <= v <= B for v in a)
sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, a)) + "\n")
