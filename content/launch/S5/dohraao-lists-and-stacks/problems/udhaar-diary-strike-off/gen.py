# Args: seed n lo hi [mode]. Prints one test: n non-zero amounts in lo..hi (0 is skipped).
# Modes: random (default);
#   plus (every amount positive: nothing is ever struck off);
#   blocks (runs that add up to 0, mixed with noise, so many strike-offs of many lengths);
#   nested (a + b + c ... then the payments back in reverse order: runs inside runs);
#   wrap32 (42949 lines of 100000, then 67296: the sum is exactly 2^32, which an int prefix sum
#           mistakes for 0; the rest of the lines are random).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def amount():
    v = 0
    while v == 0:
        v = rng.randint(lo, hi)
    return v


a = []
if mode == "plus":
    a = [rng.randint(max(1, lo), hi) for _ in range(n)]
elif mode == "blocks":
    while len(a) < n:
        if rng.random() < 0.3:
            a.append(amount())
            continue
        size = rng.randint(1, 6)
        block = [amount() for _ in range(size)]
        back = -sum(block)
        if back != 0 and lo <= back <= hi and len(a) + size + 1 <= n:
            a.extend(block + [back])
        else:
            a.append(amount())
elif mode == "nested":
    while len(a) < n:
        depth = rng.randint(1, min(8, max(1, (n - len(a)) // 2)))
        if len(a) + 2 * depth > n:
            a.append(amount())
            continue
        ups = [rng.randint(max(1, lo), hi) for _ in range(depth)]
        a.extend(ups + [-v for v in reversed(ups)])
elif mode == "wrap32":
    a = [100000] * 42949 + [67296]
    while len(a) < n:
        a.append(amount())
else:
    a = [amount() for _ in range(n)]
a = a[:n]
print(n)
print(" ".join(map(str, a)))
