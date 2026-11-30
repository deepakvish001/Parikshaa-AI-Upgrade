# Args: seed n mode V. Prints one test: "n", then the n daily earnings a[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and |a[i]| <= 10^9, but 2 * 10^5 values of 10
# characters would be far over the 900 KB input cap. So the tests with n near 2 * 10^5 use
# V <= 99 (2-digit earnings), and the tests with earnings near 10^9 stop at about 7 * 10^4 days.
# mode (the earnings):
#   rand  - random in -V..V
#   neg   - random in -V..-1: every day is a loss (the answer is negative)
#   pos   - random in 1..V: every day is a profit (the answer is the total of all days)
#   max   - every day +10^9 (the largest answer)
#   min   - every day -10^9 (the most negative answer)
#   trap  - losses in -V..-1, and somewhere a block V, -1, V: the best single block is V - 1 + V,
#           but the 2 clubs take V and V (catches the greedy "best block, then best of the rest")
#   peak  - losses in -V..-1 and 1 day of +V*1000 (catches counting 1 day for both clubs)
#   ends  - +V on the first and the last day, losses in between: the 2 blocks sit at the far ends
#   wave  - +V and -V*2//3 one after the other: many good blocks, the split point matters
#   dip   - 2 profit runs of random 1..V, with 1 deep loss of -V*n in the middle
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
V = int(args[3]) if len(args) > 3 else 99
rng = random.Random(seed)
BIG = 10**9

if mode == "rand":
    a = [rng.randint(-V, V) for _ in range(n)]
elif mode == "neg":
    a = [rng.randint(-V, -1) for _ in range(n)]
elif mode == "pos":
    a = [rng.randint(1, V) for _ in range(n)]
elif mode == "max":
    a = [BIG] * n
elif mode == "min":
    a = [-BIG] * n
elif mode == "trap":
    a = [rng.randint(-V, -1) for _ in range(n)]
    p = rng.randint(0, n - 3)
    a[p], a[p + 1], a[p + 2] = V, -1, V
elif mode == "peak":
    a = [rng.randint(-V, -1) for _ in range(n)]
    a[rng.randint(0, n - 1)] = min(BIG, V * 1000)
elif mode == "ends":
    a = [rng.randint(-V, -1) for _ in range(n)]
    a[0], a[-1] = V, V
elif mode == "wave":
    a = [V if i % 2 == 0 else -(V * 2 // 3) for i in range(n)]
elif mode == "dip":
    a = [rng.randint(1, V) for _ in range(n)]
    a[rng.randint(n // 3, 2 * n // 3)] = max(-BIG, -V * n)
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
