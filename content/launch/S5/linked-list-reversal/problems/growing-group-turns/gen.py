# Args: seed t nmin nmax [mode] [straight]. Prints t parade lines: n h, then next[1..n].
# Modes: random (default: any n), exact (n moved to a size where every group is full),
#        odd (the last group is short with an odd count), even (the last group is short with an even count),
#        near (n is a full-group size, or one cadet more or less),
#        mix (each line picks one of random, exact, odd, even). n stays inside nmin..nmax when the mode allows.
# straight = 1 keeps the line as 1, 2, ..., n; otherwise the cadet numbers are shuffled.
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
straight = len(args) > 5 and args[5] == "1"
rng = random.Random(seed)
MODES = ["random", "exact", "odd", "even"]


def leftover(n):
    size = 1
    while n >= size:
        n -= size
        size += 1
    return n  # cadets in the last, short group (0 if every group is full)


def pick(m):
    if m == "near":
        full = [k * (k + 1) // 2 for k in range(1, 450)]
        near = [f + d for f in full for d in (-1, 0, 1) if nmin <= f + d <= nmax]
        if near:
            return rng.choice(near)
    for _ in range(200):
        n = rng.randint(nmin, nmax)
        left = leftover(n)
        if m == "random" or (m == "exact" and left == 0) or (m == "odd" and left % 2 == 1) or (m == "even" and left > 0 and left % 2 == 0):
            return n
    return rng.randint(nmin, nmax)


out = [str(t)]
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    n = pick(m)
    order = list(range(1, n + 1))
    if not straight:
        rng.shuffle(order)
    nxt = [0] * (n + 1)
    for a, b in zip(order, order[1:]):
        nxt[a] = b
    out.append(f"{n} {order[0]}")
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
