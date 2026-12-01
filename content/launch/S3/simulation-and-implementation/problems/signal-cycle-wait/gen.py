# Args: seed q mode. Prints one input: "g y r q", then q arrival times on 1 line.
# Modes:
#   small  - g up to 4, y and r from 0 to 3, times up to 40 (the brute checks these)
#   edges  - times exactly on phase borders and 1 second before or after them
#   huge   - a short cycle and times near 10^18: walking cycle by cycle never ends
#   bigT   - g, y and r near 10^9: g + y + r does not fit in a 32-bit int
#   random - random lengths and times
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
TOP = 10**18

if mode == "small":
    q = rng.randint(1, 10)
    g, y, r = rng.randint(1, 4), rng.randint(0, 3), rng.randint(0, 3)
    times = [rng.randint(0, 40) for _ in range(q)]
else:
    if mode == "huge":
        g, y, r = rng.randint(1, 5), rng.randint(0, 3), rng.randint(0, 5)
    elif mode == "bigT":
        g, y, r = rng.randint(7 * 10**8, 10**9), rng.randint(7 * 10**8, 10**9), rng.randint(7 * 10**8, 10**9)
    else:
        g, y, r = rng.randint(1, 10**9), rng.randint(0, 10**9), rng.randint(0, 10**9)
    T = g + y + r
    times = []
    for _ in range(q):
        if mode in ("edges", "bigT") and rng.random() < 0.7:
            k = rng.randint(0, TOP // T - 1)
            base = k * T + rng.choice([0, g, g + y, T])
            t = base + rng.choice([-1, 0, 0, 1])
        elif mode == "huge":
            t = rng.randint(TOP - 10**12, TOP)
        else:
            t = rng.randint(0, TOP)
        times.append(min(TOP, max(0, t)))
print(g, y, r, q)
print(" ".join(map(str, times)))
