# Args: seed n q mode maxv. Prints one test: "n q", the n readings, then q lines "l r k".
# Modes:
#   random - readings in 0..maxv, k close to the average of the range (YES and NO mixed)
#   near   - k is floor(average) or floor(average) + 1, so the total is within one length of k * len
#            (catches > instead of >=, a length of r - l, and rounding)
#   big    - readings and k near 10^9, so k * len passes 2^31 and a float average rounds wrongly
#   zeros  - most readings are 0 and k is 0, 1 or 2
#   single - every query has l = r
#   wide   - every query covers almost the whole list
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
maxv = int(args[4]) if len(args) > 4 else 10**9
rng = random.Random(seed)
TOP = 10**9

if mode == "big":
    a = [TOP - rng.randint(0, 3) for _ in range(n)]
elif mode == "zeros":
    a = [0 if rng.random() < 0.8 else rng.randint(1, max(1, min(maxv, 5))) for _ in range(n)]
else:
    a = [rng.randint(0, maxv) for _ in range(n)]

pre = [0] * (n + 1)
for i in range(n):
    pre[i + 1] = pre[i] + a[i]

lines = []
for _ in range(q):
    if mode == "single":
        l = r = rng.randint(1, n)
    elif mode == "wide":
        l = rng.randint(1, max(1, n // 10))
        r = rng.randint(max(l, n - n // 10), n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    s, ln = pre[r] - pre[l - 1], r - l + 1
    base = s // ln
    if mode == "zeros":
        k = rng.choice([0, 0, 1, 2])
    elif mode in ("near", "big", "single", "wide"):
        k = base + rng.randint(0, 1)
    else:
        k = base + rng.randint(-2, 2)
    k = max(0, min(TOP, k))
    lines.append(f"{l} {r} {k}")

print(f"{n} {q}\n{' '.join(map(str, a))}\n" + "\n".join(lines))
