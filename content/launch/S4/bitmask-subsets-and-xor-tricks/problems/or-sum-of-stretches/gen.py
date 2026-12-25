# Args: seed n vmode. Prints one test: "n", then the n board patterns on 1 line.
# Size note: the stated limits are n <= 1.3 * 10^5 and patterns below 2^30, but 1.3 * 10^5
# patterns of 10 digits would be about 1.4 MB, far over the 900 KB input cap. So the tests with
# n = 1.3 * 10^5 use patterns below 2^16 (vmode small), 0..3 (tiny), mostly zeros (sparse) or
# alternate 2^30 - 1 and 0 (alt, the largest answer, about 845 KB); full 30-bit random patterns
# stop at 7 * 10^4 boards.
# vmode (the patterns):
#   rand   - random in 0..2^30 - 1
#   small  - random in 0..2^16 - 1 (bits 16..29 are off on every board: 1 run of n boards)
#   tiny   - random in 0..3
#   sparse - 0 on most boards, a random 30-bit pattern on about 1 board in 50
#   alt    - 2^30 - 1, 0, 2^30 - 1, 0, ... (almost every stretch has every bit)
#   ends   - one board near the start is 2^30 - 1 and all others are 0 (a very long run without
#            each bit reaches the last board: catches a forgotten last run and int overflow)
#   zero   - every pattern is 0 (the answer is 0)
#   top    - every pattern is 0 or 2^29
#   pow    - every pattern is a random power of 2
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
    a = [rng.randint(0, (1 << 16) - 1) for _ in range(n)]
elif vmode == "tiny":
    a = [rng.randint(0, 3) for _ in range(n)]
elif vmode == "sparse":
    a = [rng.randint(0, FULL) if rng.randrange(50) == 0 else 0 for _ in range(n)]
elif vmode == "alt":
    a = [FULL if i % 2 == 0 else 0 for i in range(n)]
elif vmode == "ends":
    a = [0] * n
    a[rng.randrange(min(n, 100))] = FULL
elif vmode == "zero":
    a = [0] * n
elif vmode == "top":
    a = [rng.choice([0, 1 << 29]) for _ in range(n)]
elif vmode == "pow":
    a = [1 << rng.randint(0, 29) for _ in range(n)]
else:
    raise SystemExit("unknown vmode " + vmode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
