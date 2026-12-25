# Args: seed n p vmode. Prints one test: "n p", then the n daily earnings a[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and a[i] <= 10^9, but 2 * 10^5 values of 10 digits
# are about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use short values
# (vmode digit/small/ones/far/ends with a small p), and the tests with 10-digit values stop at about 8 * 10^4 days.
# p: a positive number is used as it is; 0 means random in 2..10^9; -1 means random in 2..20;
#    -2 means random in n/2..2n (remainders repeat now and then, so the answers vary).
# vmode (the earnings):
#   digit - random in 1..9
#   small - random in 1..999
#   big   - random in 1..10^9
#   huge  - random in 9 * 10^8..10^9 (the total passes 2^31 - 1 after 3 days)
#   ones  - every day 1 (with p = n + 1 nothing but the whole array works: -1)
#   far   - every day a multiple of p, except 2 days near n/4 and 3n/4 that are 1 more:
#           the only cut is the stretch between them (needs p >= 3)
#   ends  - every day a multiple of p, except the first and the last day that are 1 more:
#           only the whole array works, so the answer is -1 (needs p >= 3)
#   head  - every day a multiple of p, except the first 2 days that are 1 more: the only short cut
#           is days 1..2, which needs the empty prefix in the map (needs p >= 3)
#   twin  - random small values, then the residues repeat a lot (small p): the LAST earlier
#           prefix gives a shorter cut than the first one
import random
import sys

args = sys.stdin.readline().split()
seed, n, p = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "digit"
rng = random.Random(seed)
V = 10**9
if p == 0:
    p = rng.randint(2, V)
elif p == -1:
    p = rng.randint(2, 20)
elif p == -2:
    p = rng.randint(max(2, n // 2), max(3, 2 * n))


def mult():
    k = rng.randint(1, max(1, min(9, (V - 1) // p)))
    return k * p


if vmode == "digit":
    a = [rng.randint(1, 9) for _ in range(n)]
elif vmode == "small":
    a = [rng.randint(1, 999) for _ in range(n)]
elif vmode == "big":
    a = [rng.randint(1, V) for _ in range(n)]
elif vmode == "huge":
    a = [rng.randint(9 * 10**8, V) for _ in range(n)]
elif vmode == "ones":
    a = [1] * n
elif vmode == "far":
    a = [mult() for _ in range(n)]
    i, j = n // 4, (3 * n) // 4
    a[i] += 1
    a[j] += 1
elif vmode == "ends":
    a = [mult() for _ in range(n)]
    a[0] += 1
    a[n - 1] += 1
elif vmode == "head":
    a = [mult() for _ in range(n)]
    a[0] += 1
    a[1] += 1
elif vmode == "twin":
    a = [rng.randint(1, 3) * rng.choice([1, p]) for _ in range(n)]
else:
    raise SystemExit("unknown vmode " + vmode)

sys.stdout.write(f"{n} {p}\n" + " ".join(map(str, a)) + "\n")
