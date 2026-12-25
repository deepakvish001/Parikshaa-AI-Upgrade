# Args: seed n k vmode. Prints one test: "n k", then the n visitor forecasts v[1..n].
# k = 0 means k = n // 2 (the two blocks fill every day); k = -1 means k = n // 4.
# Size note: the stated limits are n <= 2 * 10^5 and v[i] <= 10^9, but 2 * 10^5 values of 10 digits
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use
# 1- or 2-digit forecasts (vmode digit/two/straddle), and the tests with v[i] near 10^9 on every day
# stop at about 7.8 * 10^4 days.
# vmode (the forecasts):
#   digit    - random in 0..9
#   two      - random in 0..99
#   big      - random in 0..10^9
#   max      - every day 10^9 (the largest total)
#   zero     - every day 0 (the answer is 0)
#   straddle - small days (0..9) with 1 run of 2k busy days (9) whose 2 middle days are very busy
#              (99): the single best block sits across the middle and leaves no good second block,
#              so taking the best block first is wrong
#   climb    - v[i] grows with i (best blocks are at the right end, touching)
#   spikes   - mostly 0 with a few huge days: overlapping blocks would count one spike twice
#   touch    - small days (0..9) and 1 run of 2k days of 99: the 2 blocks must touch (catches leaving a
#              gap day between them)
#   ends     - small days (0..9), k days of 99 at the very start and k at the very end (catches a loop
#              that misses the first or the last block)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "digit"
rng = random.Random(seed)
V = 10**9
if k == 0:
    k = n // 2
elif k == -1:
    k = max(1, n // 4)

if vmode == "digit":
    v = [rng.randint(0, 9) for _ in range(n)]
elif vmode == "two":
    v = [rng.randint(0, 99) for _ in range(n)]
elif vmode == "big":
    v = [rng.randint(0, V) for _ in range(n)]
elif vmode == "max":
    v = [V] * n
elif vmode == "zero":
    v = [0] * n
elif vmode == "straddle":
    v = [rng.randint(0, 9) for _ in range(n)]
    st = rng.randint(0, n - 2 * k)
    for i in range(st, st + 2 * k):
        v[i] = 9
    v[st + k - 1] = 99
    v[st + k] = 99
elif vmode == "climb":
    v = [min(V, i // max(1, n // 90)) for i in range(n)]
elif vmode == "spikes":
    v = [0] * n
    for _ in range(max(1, n // 50)):
        v[rng.randrange(n)] = rng.randint(V // 2, V)
elif vmode == "touch":
    v = [rng.randint(0, 9) for _ in range(n)]
    st = rng.randint(0, n - 2 * k)
    v[st:st + 2 * k] = [99] * (2 * k)
elif vmode == "ends":
    v = [rng.randint(0, 9) for _ in range(n)]
    v[:k] = [99] * k
    v[n - k:] = [99] * k
else:
    raise SystemExit("unknown vmode " + vmode)

sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, v)) + "\n")
