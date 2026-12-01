# Args: seed n mode w10 w20 w50. Prints one test: n, then n notes, each 10, 20 or 50.
# w10, w20 and w50 are the weights of the 3 notes when a note is drawn at random.
# Modes:
#   random - every note drawn by weight (the stall usually gets stuck early)
#   yes    - every note drawn by weight among the notes the stall can still serve, so every
#            customer is served and the answer is YES
#   late   - like yes, but once the position passes n / 2 and the box is low, 1 note that
#            cannot be served is placed; the rest is random (the answer is that position)
#   last   - like yes, then the box is drained near the end so the last customer cannot be served
#   tens   - the block 10 10 10 10 20 20 50 20 repeated (breaks "tens first" for a 50)
#   twos   - the block 10 10 20 20 50 repeated (breaks "forgot 20 + 20")
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
w = [int(x) for x in args[3:6]] if len(args) >= 6 else [3, 2, 1]
rng = random.Random(seed)


def can(note, t, tw):
    if note == 10:
        return True
    if note == 20:
        return t >= 1
    u = min(2, tw)
    return t >= 4 - 2 * u


def step(note, t, tw):
    if note == 10:
        return t + 1, tw
    if note == 20:
        return t - 1, tw + 1
    u = min(2, tw)
    return t - (4 - 2 * u), tw - u


notes = []
if mode == "random":
    notes = rng.choices([10, 20, 50], weights=w, k=n)
elif mode in ("tens", "twos"):
    block = [10, 10, 10, 10, 20, 20, 50, 20] if mode == "tens" else [10, 10, 20, 20, 50]
    while len(notes) < n:
        notes.extend(block)
    notes = notes[:n]
else:
    t = tw = 0
    placed = False
    for i in range(n):
        low = t == 0 or 10 * t + 20 * tw < 40
        if (mode == "late" and not placed and i >= n // 2 and low) or (mode == "last" and i == n - 1):
            bad = [x for x in (20, 50) if not can(x, t, tw)]
            if bad:
                notes.append(rng.choice(bad))
                placed = True
                continue
        if placed:
            notes.append(rng.choices([10, 20, 50], weights=w)[0])
            continue
        if mode == "last" and n - 1 - i <= (10 * t + 20 * tw) // 40 + 4:
            # Drain the box so that the last customer cannot be served: 50s while 40 can be
            # given, then 20s use up the tens, and a 10 only when nothing else can be served.
            x = 50 if can(50, t, tw) else (20 if can(20, t, tw) else 10)
            notes.append(x)
            t, tw = step(x, t, tw)
            continue
        opts = [x for x in (10, 20, 50) if can(x, t, tw)]
        x = rng.choices(opts, weights=[w[[10, 20, 50].index(o)] for o in opts])[0]
        notes.append(x)
        t, tw = step(x, t, tw)
print(n)
print(" ".join(map(str, notes)))
