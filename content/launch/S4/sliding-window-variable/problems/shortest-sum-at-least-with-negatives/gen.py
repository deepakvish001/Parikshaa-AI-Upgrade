# Args: seed n vmode kmode. Prints one test: "n K", then the n daily results a[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and |a[i]| <= 10^9, but 2 * 10^5 values of 11 bytes each
# would be far over the 900 KB input cap. So the tests with n near 2 * 10^5 use 1-digit values
# (vmode digit/pos/negs/drift/crash/ones), and the tests with values near 10^9 (vmode big/maxv) stop at
# about 6.5 * 10^4 days.
# vmode (the daily results):
#   digit - random in -9..9
#   pos   - random in 0..9 (no losses: the plain window is right here)
#   negs  - random in -9..-1 (every day a loss: no block reaches K)
#   drift - random in -9..8 (a slow downward drift: blocks that reach K are long or missing)
#   crash - mostly -9..9, but about 3% of the days are a big loss (-400..-100) and 3% a big gain
#           (100..400): the prefix totals jump, which catches a deque that never pops from the back
#   trap  - repeated pieces "x, -(x + 20..60), then 2..6 small gains": a gain, a crash, a recovery.
#           A start before the crash is old and high; the best start is right after the crash.
#   big   - random in -10^9..10^9 (prefix totals pass 2^31 - 1)
#   maxv  - every day +10^9 (the largest totals)
#   ones  - every day +1
# kmode: an integer is used as K; otherwise
#   max   - K = the best block total (the answer exists; with digits it is often long)
#   over  - K = the best block total + 1 (no block reaches K: the answer is -1)
#   half  - K = max(1, best block total // 2)
#   tenth - K = max(1, best block total // 10)
#   dip   - "gain, loss a little smaller than the gain" again and again, then a big gain: the running
#           total never drops to 0, so resetting the window only at a total <= 0 keeps useless days
#   jump  - many small gains and then one very big day, K a bit above it: many starts reach K at the
#           same end, so popping the front only once per end records a block that is too long

import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "digit"
kmode = args[3] if len(args) > 3 else "half"
rng = random.Random(seed)
V = 10**9

if vmode == "digit":
    a = [rng.randint(-9, 9) for _ in range(n)]
elif vmode == "pos":
    a = [rng.randint(0, 9) for _ in range(n)]
elif vmode == "negs":
    a = [rng.randint(-9, -1) for _ in range(n)]
elif vmode == "drift":
    a = [rng.randint(-9, 8) for _ in range(n)]
elif vmode == "crash":
    a = []
    for _ in range(n):
        x = rng.random()
        if x < 0.03:
            a.append(-rng.randint(100, 400))
        elif x < 0.06:
            a.append(rng.randint(100, 400))
        else:
            a.append(rng.randint(-9, 9))
elif vmode == "trap":
    a = []
    while len(a) < n:
        x = rng.randint(1, 9)
        a.append(x)
        a.append(-(x + rng.randint(20, 60)))
        for _ in range(rng.randint(2, 6)):
            a.append(rng.randint(1, 9))
    a = a[:n]
elif vmode == "big":
    a = [rng.randint(-V, V) for _ in range(n)]
elif vmode == "maxv":
    a = [V] * n
elif vmode == "ones":
    a = [1] * n
elif vmode == "dip":
    a = []
    while len(a) < n - 5:
        g = rng.randint(3, 9)
        a += [g, -(g - 1)]
    a = a[:n - 5] + [9, 9, 9, 9, 9]
elif vmode == "jump":
    a = [1] * n
    a[n - 2] = 10**6
else:
    raise SystemExit("unknown vmode " + vmode)

best_total = None
cur = 0
for x in a:
    cur = max(x, cur + x)
    best_total = cur if best_total is None else max(best_total, cur)

if kmode.lstrip("-").isdigit():
    k = int(kmode)
elif kmode == "max":
    k = max(1, best_total)
elif kmode == "over":
    k = max(1, best_total + 1)
elif kmode == "half":
    k = max(1, best_total // 2)
elif kmode == "tenth":
    k = max(1, best_total // 10)
else:
    raise SystemExit("unknown kmode " + kmode)

sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, a)) + "\n")
