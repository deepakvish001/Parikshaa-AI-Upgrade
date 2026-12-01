# Args: seed n vmode smode. Prints one test: "n S", then the n daily loads a[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and a[i] <= 10^9, but 2 * 10^5 values of 10 digits
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use short
# loads (vmode digit/bin/zeros), and the tests with loads near 10^9 stop at about 8 * 10^4 days.
# vmode (the loads):
#   digit  - random in 0..9, about 1 in 4 is 0
#   bin    - random 0 or 1
#   zeros  - mostly 0, sometimes 1..9 (long runs of zeros)
#   big    - random in 0..10^9, about 1 in 5 is 0
#   max    - every day 10^9
#   zero   - every day 0
#   nozero - random in 1..9 (no zero at all)
# smode (the quota S):
#   sub    - S = total of a random block (an answer exists)
#   long   - S = total of a random block of about half the days (long windows, the slow idea walks far)
#   rand   - random S between 0 and the total of all days
#   zero   - S = 0
#   total  - S = total of all days
#   miss   - S = total of all days + 1 (no answer)
#   huge   - S = 2 * 10^14, the largest quota
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "digit"
smode = args[3] if len(args) > 3 else "sub"
rng = random.Random(seed)
V = 10**9


def load():
    if vmode == "digit":
        return 0 if rng.random() < 0.25 else rng.randint(1, 9)
    if vmode == "bin":
        return rng.randint(0, 1)
    if vmode == "zeros":
        return 0 if rng.random() < 0.85 else rng.randint(1, 9)
    if vmode == "big":
        return 0 if rng.random() < 0.2 else rng.randint(1, V)
    if vmode == "max":
        return V
    if vmode == "zero":
        return 0
    if vmode == "nozero":
        return rng.randint(1, 9)
    raise SystemExit("unknown vmode " + vmode)


a = [load() for _ in range(n)]
total = sum(a)
if smode == "sub":
    i = rng.randint(0, n - 1)
    j = rng.randint(i, n - 1)
    S = sum(a[i:j + 1])
elif smode == "long":
    length = max(1, n // 2 + rng.randint(-n // 10, n // 10))
    i = rng.randint(0, n - length)
    S = sum(a[i:i + length])
elif smode == "rand":
    S = rng.randint(0, total)
elif smode == "zero":
    S = 0
elif smode == "total":
    S = total
elif smode == "miss":
    S = total + 1
elif smode == "huge":
    S = 2 * 10**14
else:
    raise SystemExit("unknown smode " + smode)

sys.stdout.write(f"{n} {S}\n" + " ".join(map(str, a)) + "\n")
