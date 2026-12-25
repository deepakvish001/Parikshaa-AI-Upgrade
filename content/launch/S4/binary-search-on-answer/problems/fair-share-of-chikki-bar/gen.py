# Args: seed n vmax mode [k]. Prints one test: "n k", then the n sweetness values s[1..n].
# k is the given number if it is 0 or more, otherwise random in 0..n - 1 (spread on a log scale).
# Size note: the stated limits are n <= 10^5 and s[i] <= 10^9, but 10^5 values of 10 digits would be
# about 1.1 MB, over the 900 KB cap. So the tests with n = 10^5 use vmax <= 10^6 (7 digits), and the
# tests with values near 10^9 (mode big) have at most 7.5 * 10^4 pieces.
# mode:
#   rand  - s random in 1..vmax
#   big   - s random in vmax - 1000..vmax (use vmax = 10^9: parts pass 2^31 - 1 after 3 pieces)
#   equal - every s is vmax
#   spike - s random in 1..9, with a few pieces of vmax here and there
#   tail  - s random in 1..vmax, but the last 5 pieces are 1 (a sweet-poor tail at the end)
#   exact - k + 1 parts of equal length, each summing to exactly vmax (needs k >= 0 and (k + 1) dividing n):
#           the answer equals the average, so "> x" for ">= x" or hi = average - 1 fails
#   lump  - s random in 1..9 and 1 piece of vmax in the middle: the answer is far below the average
import random
import sys

args = sys.stdin.readline().split()
seed, n, vmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
kg = int(args[4]) if len(args) > 4 else -1
rng = random.Random(seed)

if mode == "rand":
    s = [rng.randint(1, vmax) for _ in range(n)]
elif mode == "big":
    s = [rng.randint(max(1, vmax - 1000), vmax) for _ in range(n)]
elif mode == "equal":
    s = [vmax] * n
elif mode == "spike":
    s = [rng.randint(1, 9) for _ in range(n)]
    for _ in range(max(1, n // 50)):
        s[rng.randrange(n)] = vmax
elif mode == "exact":
    size = n // (kg + 1)
    s = []
    for _ in range(kg + 1):
        w = [rng.randint(50, 150) for _ in range(size)]
        sw = sum(w)
        part = [vmax * x // sw for x in w]
        part[0] += vmax - sum(part)
        s += part
    n = len(s)
elif mode == "lump":
    s = [rng.randint(1, 9) for _ in range(n)]
    s[n // 2] = vmax
elif mode == "tail":
    s = [rng.randint(1, vmax) for _ in range(n)]
    for i in range(max(0, n - 5), n):
        s[i] = 1
else:
    raise SystemExit("unknown mode " + mode)

if kg >= 0:
    k = min(kg, n - 1)
else:
    k = int(round(n ** rng.random())) - 1
    k = max(0, min(n - 1, k))
sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, s)) + "\n")
