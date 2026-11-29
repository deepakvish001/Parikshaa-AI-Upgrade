# Args: seed t lo hi [mode]. Prints one test: t pass numbers in lo..hi.
# Modes: random (default), mirror (only numbers that read the same both ways),
#        tens (numbers that end in 0, and 0 itself if allowed),
#        mixed (a mix: mirrors, near-mirrors, numbers ending in 0, and random numbers).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def mirror_in_range():
    for _ in range(200):
        length = rng.randint(len(str(lo)), len(str(hi)))
        half = [rng.randint(1 if length > 1 else 0, 9)] + [rng.randint(0, 9) for _ in range((length + 1) // 2 - 1)]
        digits = half + half[: length // 2][::-1]
        x = int("".join(map(str, digits)))
        if lo <= x <= hi:
            return x
    return rng.randint(lo, hi)


def tens_in_range():
    if lo == 0 and rng.random() < 0.1:
        return 0
    x = rng.randint(max(lo, 1), hi) // 10 * 10
    while x < lo:
        x += 10
    return x if x <= hi else lo


lines = [str(t)]
for _ in range(t):
    if mode == "mirror":
        n = mirror_in_range()
    elif mode == "tens":
        n = tens_in_range()
    elif mode == "mixed":
        r = rng.random()
        if r < 0.4:
            n = mirror_in_range()
        elif r < 0.6:
            n = min(hi, mirror_in_range() + rng.choice([1, 10]))
        elif r < 0.8:
            n = tens_in_range()
        else:
            n = rng.randint(lo, hi)
    else:
        n = rng.randint(lo, hi)
    lines.append(str(n))
print("\n".join(lines))
