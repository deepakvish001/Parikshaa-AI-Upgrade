# Args: seed n mode [maxv]. Prints one test: n, then the n jump lengths a[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and a[i] <= 10^6, but 2 * 10^5 values of 7 digits would be about
# 1.6 MB, far over the 900 KB input cap. So the tests with n = 2 * 10^5 use short jump lengths (up to 2 digits), and
# the tests with jump lengths near n (the slow-relaxation tests) stop at n = 1.4 * 10^5 with 5-6 digit values.
# mode:
#   rand   - a[i] uniform in 0..maxv (may get stuck: answer -1)
#   pos    - a[i] uniform in 1..maxv (never stuck)
#   ones   - every a[i] = 1 (the largest answer, n - 1 jumps)
#   wall   - like pos, but a block of maxv zeros in the middle that no stone can jump over (answer -1)
#   gap    - like pos, but 1 stone in the middle is 0 and the stones before it cannot pass it (answer -1)
#   huge   - every a[i] = 10^6 (1 jump)
#   big    - a[i] uniform in n/2..n: every stone covers most of the river (catches the slow relaxation)
#   motif  - "2 3 0 0" repeated, then a last stone: jumping as far as possible lands on a 0 (answer 2 per block)
#   ties   - "2 1 1" repeated, then a last stone: 2 stones in reach have the same a[] (catches picking the first)
#   exact  - pos, but the last value is adjusted so a layer ends exactly on the last stone often
#   short  - pos, but no stone can hop past stone n - 1 (the last but one): the far bank is missed by
#            exactly 1 stone (answer -1; catches a reach test that is off by 1)
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
maxv = int(args[3]) if len(args) > 3 else 9
rng = random.Random(seed)
M = 10**6

if mode == "rand":
    a = [rng.randint(0, maxv) for _ in range(n)]
elif mode in ("pos", "exact"):
    a = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "ones":
    a = [1] * n
elif mode == "wall":
    a = [rng.randint(1, maxv) for _ in range(n)]
    s = n // 2
    for i in range(s, min(n - 1, s + maxv)):
        a[i] = 0
elif mode == "gap":
    a = [1] * n
    a[n // 2] = 0
elif mode == "huge":
    a = [M] * n
elif mode == "big":
    a = [rng.randint(n // 2, n) for _ in range(n)]
elif mode == "motif":
    k = max(1, (n - 1) // 4)
    a = [2, 3, 0, 0] * k + [rng.randint(0, 9)]
    a = a[:n] if len(a) > n else a
elif mode == "ties":
    k = max(1, (n - 1) // 3)
    a = [2, 1, 1] * k + [rng.randint(0, 9)]
elif mode == "short":
    a = [rng.randint(1, maxv) for _ in range(n)]
    for i in range(n - 1):
        a[i] = min(a[i], max(0, n - 2 - i))
else:
    raise SystemExit("unknown mode " + mode)

if mode == "exact" and n >= 2:
    a[-1] = 0
sys.stdout.write(f"{len(a)}\n" + " ".join(map(str, a)) + "\n")
