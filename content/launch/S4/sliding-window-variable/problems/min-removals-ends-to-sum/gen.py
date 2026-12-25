# Args: seed n vmode xmode. Prints one test: "n x", then the n wagon loads w[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and w[i] <= 10^9, but 2 * 10^5 loads of 10 digits
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use 1-digit
# loads (vmode digit/small/ones), and the tests with loads near 10^9 (vmode big/max) stop at
# 8 * 10^4 wagons, which still pushes the totals to about 8 * 10^13 (far past 2^31 - 1).
# vmode (the loads, all >= 1):
#   digit - random in 1..9
#   small - random in 1..3 (many blocks share a sum)
#   ones  - every wagon 1
#   big   - random in 1..10^9
#   max   - every wagon 10^9
#   spiky - mostly 1..9 with a few wagons near 10^9
# xmode (x, always 1 <= x <= 10^15):
#   mid    - total minus the sum of a random middle block (an answer exists)
#   near   - total minus the sum of a short middle block (x is close to the whole train: the
#            slow "try every split" walk does about n^2 / 2 steps)
#   all    - x = total (detach the whole train: answer n)
#   over   - x = total + 1 (answer -1)
#   prefix - x = sum of the first k wagons
#   suffix - x = sum of the last k wagons
#   rand   - random in 1..total (often -1 when the loads are big)
#   near1  - x = total - 1 (an answer only if an inner wagon or block weighs 1)
# vmode "lure" (xmode "lure"): the front starts with a heavy wagon that must stay, and x is the sum of
#            several light wagons at the back, so taking the heavier end first goes wrong.

import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "digit"
xmode = args[3] if len(args) > 3 else "mid"
rng = random.Random(seed)
V = 10**9

if vmode == "digit":
    w = [rng.randint(1, 9) for _ in range(n)]
elif vmode == "small":
    w = [rng.randint(1, 3) for _ in range(n)]
elif vmode == "ones":
    w = [1] * n
elif vmode == "big":
    w = [rng.randint(1, V) for _ in range(n)]
elif vmode == "max":
    w = [V] * n
elif vmode == "spiky":
    w = [rng.randint(V - 1000, V) if rng.random() < 0.01 else rng.randint(1, 9) for _ in range(n)]
elif vmode == "lure":
    k = max(1, n // 3)
    w = [9] + [rng.randint(5, 9) for _ in range(n - k - 1)] + [rng.randint(1, 3) for _ in range(k)]
else:
    raise SystemExit("unknown vmode " + vmode)

total = sum(w)
if xmode == "mid":
    l = rng.randint(0, n - 1)
    r = rng.randint(l, n - 1)
    x = total - sum(w[l:r + 1])
elif xmode == "near":
    l = rng.randint(n // 3, n // 2)
    r = min(n - 1, l + rng.randint(0, 3))
    x = total - sum(w[l:r + 1])
elif xmode == "all":
    x = total
elif xmode == "over":
    x = total + 1
elif xmode == "prefix":
    x = sum(w[:rng.randint(1, n)])
elif xmode == "suffix":
    x = sum(w[n - rng.randint(1, n):])
elif xmode == "rand":
    x = rng.randint(1, total)
elif xmode == "near1":
    x = total - 1
elif xmode == "lure":
    x = sum(w[n - max(1, n // 3):])
else:
    raise SystemExit("unknown xmode " + xmode)
x = max(1, min(x, 10**15))

sys.stdout.write(f"{n} {x}\n{' '.join(map(str, w))}\n")
