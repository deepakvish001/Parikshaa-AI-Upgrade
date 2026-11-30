# Args: seed n mode [p]. Prints one test: n, then the n earnings.
# All values keep |a[i]| <= 10^9; n <= 7 * 10^4 keeps the largest input near 800 KB.
# Modes:
#   random - any values in -10^9..10^9 (a fair plot is very rare)
#   none   - like random, but changed until no plot is fair (answer -1)
#   plant  - a fair plot is planted at position p (default: random); an earlier one may exist
#   late   - a fair plot is planted at position n - p (default p = 0, the last plot)
#   small  - values in -3..3, so several plots are often fair (first vs last)
#   zeros  - mostly 0 with a few equal pairs, so many plots are fair
#   big    - every value 10^9 or close to it, so totals pass 2^31 and 2^32
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
extra = int(args[3]) if len(args) > 3 else None
rng = random.Random(seed)
B = 10**9


def first_fair(a):
    total, left = sum(a), 0
    for i, x in enumerate(a):
        if left == total - left - x:
            return i + 1
        left += x
    return -1


def push(a, idx, delta):
    """Change the values at the positions idx by delta in total, staying inside -B..B."""
    idx = idx[:]
    rng.shuffle(idx)
    for j in idx:
        if delta == 0:
            break
        room = B - a[j] if delta > 0 else a[j] + B
        take = min(room, abs(delta))
        a[j] += take if delta > 0 else -take
        delta += -take if delta > 0 else take
    return delta


def plant(a, p):
    """Make plot p (1-based) fair: total of plots 1..p-1 == total of plots p+1..n."""
    left_idx, right_idx = list(range(p - 1)), list(range(p, n))
    diff = sum(a[: p - 1]) - sum(a[p:])
    rest = push(a, right_idx, diff) if right_idx else diff
    if rest:
        push(a, left_idx, -rest)


if mode == "small":
    a = [rng.randint(-3, 3) for _ in range(n)]
elif mode == "zeros":
    a = [0] * n
    for _ in range(max(1, n // 20)):
        j, k, v = rng.randrange(n), rng.randrange(n), rng.randint(1, B)
        a[j] += v if a[j] + v <= B else 0
        a[k] -= v if a[k] - v >= -B else 0
elif mode == "big":
    a = [B - rng.randint(0, 3) for _ in range(n)]
else:
    a = [rng.randint(-B, B) for _ in range(n)]

if mode in ("plant", "big"):
    plant(a, extra if extra else rng.randint(1, n))
elif mode == "late":
    plant(a, n - (extra or 0))
elif mode == "none":
    while first_fair(a) != -1:
        j = rng.randrange(n)
        a[j] = a[j] - 1 if a[j] > -B else a[j] + 1
print(f"{n}\n{' '.join(map(str, a))}")
