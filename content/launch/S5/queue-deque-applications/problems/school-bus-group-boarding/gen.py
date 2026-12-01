# Args: seed n m [mode]. Prints one test: n group sizes in line order and m bus capacities.
# Modes: random (default), exact (many buses fill up exactly), big (groups near 10^9, buses up to 10^14),
#        block (a group bigger than most buses blocks the line for a while), many (small groups, small buses).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "big":
    g = [rng.randint(7 * 10**8, 10**9) for _ in range(n)]
elif mode == "many":
    g = [rng.randint(1, 3) for _ in range(n)]
else:
    g = [rng.randint(1, 12) for _ in range(n)]
if mode == "block":
    for _ in range(max(1, n // 20)):
        g[rng.randrange(n)] = rng.randint(30, 60)
c = []
pos = 0
for _ in range(m):
    if mode in ("exact", "block") and pos < n and rng.random() < 0.6:
        k = rng.randint(1, 4)
        cap = sum(g[pos:pos + k])
        c.append(max(1, cap + (rng.choice([0, 0, -1]) if mode == "block" else 0)))
        # follow the line roughly (the generator only aims; the reference decides)
        if cap <= c[-1]:
            pos += k
    elif mode == "big":
        c.append(rng.choice([rng.randint(1, 10**9), rng.randint(2 * 10**9, 5 * 10**9), rng.randint(10**12, 10**14)]))
    elif mode == "many":
        c.append(rng.randint(1, 8))
    else:
        c.append(rng.randint(1, 40))
print(n, m)
print(" ".join(map(str, g)))
print(" ".join(map(str, c)))
