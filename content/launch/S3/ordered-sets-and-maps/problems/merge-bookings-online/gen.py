# Args: seed n mode. Prints one test: n, then n bookings "l r" with
# -2 * 10^9 <= l <= r <= 2 * 10^9.
# Modes:
#   small    - seconds in 0 .. 40, short bookings: overlaps, touches and repeats (the brute checks these)
#   random   - bookings anywhere in -2 * 10^9 .. 2 * 10^9, lengths from 1 to 10^6
#   touch    - most bookings start right after a block ends or end right before one starts,
#              so the "r + 1 = l joins" rule decides almost every answer
#   back     - most bookings start inside an existing block: only the block before can join them
#   disjoint - bookings with gaps of at least 2 seconds, in random order: the blocks never join,
#              there are up to n blocks at once (rescanning every block is far too slow)
#   desc     - like disjoint, but from right to left, so each new block becomes the first one
#   wide     - long bookings near both ends of the range: the total passes 2^31 - 1
#   sweep    - many short disjoint bookings, and now and then a long one that swallows many blocks
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 2 * 10**9
out = []


def clamp(x):
    return max(-M, min(M, x))


def add(l, r):
    l, r = clamp(l), clamp(r)
    if l > r:
        l, r = r, l
    out.append(f"{l} {r}")


if mode == "small":
    for _ in range(n):
        l = rng.randint(0, 40)
        add(l, l + rng.choice([0, 0, 1, 2, 3, 5]))
elif mode in ("disjoint", "desc"):
    step = (2 * M) // n
    cells = list(range(n))
    if mode == "disjoint":
        rng.shuffle(cells)
    else:
        cells.reverse()
    for c in cells:
        base = -M + c * step
        add(base, base + rng.randint(0, max(0, step - 2)))
elif mode == "wide":
    for _ in range(n):
        if rng.random() < 0.5:
            l = -M + rng.randint(0, 10**6)
            add(l, l + rng.randint(10**8, 19 * 10**8))
        else:
            r = M - rng.randint(0, 10**6)
            add(r - rng.randint(10**8, 19 * 10**8), r)
else:
    blocks = []   # bookings given so far, used to aim new ones at existing edges
    for k in range(n):
        if mode == "touch" and blocks and rng.random() < 0.8:
            l0, r0 = rng.choice(blocks)
            ln = rng.randint(0, 50)
            if rng.random() < 0.5:
                l, r = r0 + 1, r0 + 1 + ln
            else:
                l, r = l0 - 1 - ln, l0 - 1
        elif mode == "back" and blocks and rng.random() < 0.8:
            l0, r0 = rng.choice(blocks)
            l = rng.randint(l0, r0)
            r = l + rng.randint(0, 3 * (r0 - l0 + 1))
        elif mode == "sweep" and rng.random() < 0.02:
            l = rng.randint(-M, M)
            r = l + rng.randint(10**7, 4 * 10**8)
        elif mode in ("touch", "back"):
            l = rng.randint(-10**6, 10**6)
            r = l + rng.randint(0, 100)
        elif mode == "sweep":
            l = rng.randint(-M, M)
            r = l + rng.randint(0, 1000)
        else:
            l = rng.randint(-M, M)
            r = l + rng.randint(0, 10**6)
        l, r = clamp(l), clamp(r)
        blocks.append((l, r))
        add(l, r)
print(n)
print("\n".join(out))
