# Args: seed n q mode. Prints one test: "n q", the n readings, then q lines "l r" (1-based, l <= r).
# The largest tests (n = 10^5 readings of up to 3 characters, q = 4 * 10^4) are about 820 KB, under the 900 KB cap.
# Modes:
#   random  - readings -60..60, random ranges
#   small   - readings -5..5, random ranges (the brute checks these)
#   negodd  - most readings are negative odd numbers (x % 2 is -1 in C++ and Java)
#   neg     - every reading is negative, -60..-1
#   allodd  - every reading is odd, so every answer is 0
#   alleven - every reading is even, so every answer is r - l + 1
#   single  - readings -60..60, every range is 1 hour
#   whole   - readings -60..60, every range is the whole log
#   lfirst  - odd readings, except that the first hour l of every range is made even
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def odd(lo, hi):
    while True:
        x = rng.randint(lo, hi)
        if x % 2:
            return x


def even(lo, hi):
    while True:
        x = rng.randint(lo, hi)
        if x % 2 == 0:
            return x


if mode == "small":
    a = [rng.randint(-5, 5) for _ in range(n)]
elif mode == "negodd":
    a = [odd(-59, -1) if rng.random() < 0.7 else rng.randint(-60, 60) for _ in range(n)]
elif mode == "neg":
    a = [rng.randint(-60, -1) for _ in range(n)]
elif mode == "allodd":
    a = [odd(-59, 59) for _ in range(n)]
elif mode == "alleven":
    a = [even(-60, 60) for _ in range(n)]
elif mode == "lfirst":
    a = [odd(-59, 59) for _ in range(n)]
else:
    a = [rng.randint(-60, 60) for _ in range(n)]


def one():
    if mode == "single":
        x = rng.randint(1, n)
        return x, x
    if mode in ("whole", "alleven", "allodd") and rng.random() < 0.5:
        return 1, n
    l, r = rng.randint(1, n), rng.randint(1, n)
    return min(l, r), max(l, r)


qs = [one() for _ in range(q)]
if mode == "lfirst":
    # make the first reading of each range even (the rest start odd), so dropping hour l changes the count
    for l, r in qs:
        a[l - 1] = even(-60, 60)
print("\n".join([f"{n} {q}", " ".join(map(str, a))] + [f"{l} {r}" for l, r in qs]))
