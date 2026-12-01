# Args: seed q mode. Prints one test: "q", then q lines "D M Y d".
# Modes:
#   random  - any valid date from 1900 to 9999, d anywhere in 0..10^9
#   small   - d from 0 to 3000, dates close to century years (1900, 2000, 2100, ...)
#   feb     - dates from 20 February to 1 March of century and leap years, d from 0 to 800
#   big     - d from 10^9 - 10^6 to 10^9
#   edges   - mixes 31 December, 1 January, 29 February, d = 0 and d = 10^9
#   long    - like random, but every d is at least 5 * 10^8
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
MONTH = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


def leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)


def mlen(m, y):
    return 29 if m == 2 and leap(y) else MONTH[m]


def any_date(lo=1900, hi=9999):
    y = rng.randint(lo, hi)
    m = rng.randint(1, 12)
    return rng.randint(1, mlen(m, y)), m, y


def near_century():
    c = rng.choice([1900, 2000, 2100, 2200, 2300, 2400, 2800, 3000, 9900])
    return any_date(max(1900, c - 2), min(9999, c + 1))


lines = []
for _ in range(q):
    if mode == "small":
        dd, mm, yy = near_century()
        d = rng.randint(0, 3000)
    elif mode == "feb":
        yy = rng.choice([1900, 1904, 1996, 2000, 2024, 2100, 2400, 2500, 9996, 9900])
        dd, mm = rng.choice([(20, 2), (27, 2), (28, 2), (1, 3)] + ([(29, 2)] if leap(yy) else []))
        d = rng.randint(0, 800)
    elif mode == "big":
        dd, mm, yy = any_date()
        d = rng.randint(10**9 - 10**6, 10**9)
    elif mode == "edges":
        yy = rng.randint(1900, 9999)
        dd, mm = rng.choice([(31, 12), (1, 1), (28, 2), (1, 3), (30, 11)])
        if rng.random() < 0.2:
            yy = rng.choice([1904, 2000, 2400, 9996])
            dd, mm = 29, 2
        d = rng.choice([0, 1, 59, 365, 366, 146097, 146096, 10**9, rng.randint(0, 10**9)])
    elif mode == "long":
        dd, mm, yy = any_date()
        d = rng.randint(5 * 10**8, 10**9)
    else:
        dd, mm, yy = any_date()
        d = rng.randint(0, 10**9)
    lines.append(f"{dd} {mm} {yy} {d}")
print(q)
print("\n".join(lines))
