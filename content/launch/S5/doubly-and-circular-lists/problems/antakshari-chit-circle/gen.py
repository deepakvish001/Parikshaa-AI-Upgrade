# Args: seed n mode [d]. Prints one test: n and the n chits k_1..k_n.
# For round i, r = n - i + 1 friends are left and m = (k_i - 1) mod r.
# The generator picks m first, then k = m + 1 + r * j for a random j (so k can be huge),
# and keeps the promise: the sum over rounds of min(m, r - m) is at most 2 * 10^6.
# Modes:
#   short  - m is at most d places ahead (forward walks)
#   back   - m is at most d places BEHIND (m = r - 1 - x): a forward-only walk crosses the circle
#   mixed  - each round short ahead or short behind
#   ones   - every k = 1 (the order is 1, 2, ..., n)
#   any    - m is uniform in 0..r-1 (only for small n, where the promise holds anyway)
#   huge   - like mixed, but every k is close to 10^9
#   mult   - each round k is a multiple of the friends left (the friend behind leaves) or one more (the counter leaves)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "mixed"
d = int(args[3]) if len(args) > 3 else 30
rng = random.Random(seed)
BUDGET = 2 * 10**6
KMAX = 10**9
used = 0
chits = []
for i in range(n):
    r = n - i
    if mode == "ones":
        m = 0
    elif mode == "any":
        m = rng.randint(0, r - 1)
    elif mode == "mult":
        m = 0 if rng.random() < 0.5 else r - 1
    else:
        x = rng.randint(0, min(d, r - 1))
        if mode == "short":
            m = x
        elif mode == "back":
            m = (r - 1 - x) % r
        else:
            m = x if rng.random() < 0.5 else (r - 1 - x) % r
    cost = min(m, r - m)
    if used + cost > BUDGET:
        m, cost = 0, 0
    used += cost
    top = (KMAX - m - 1) // r
    if mode == "huge":
        j = rng.randint(max(0, top - 1000), top)
    elif rng.random() < 0.5:
        j = 0
    else:
        j = rng.randint(0, top)
    k = m + 1 + r * j
    assert 1 <= k <= KMAX and (k - 1) % r == m
    chits.append(k)
assert used <= BUDGET
print(n)
print(" ".join(map(str, chits)))
