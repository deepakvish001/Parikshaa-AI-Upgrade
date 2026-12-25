# Args: seed q ymode. Prints one test: q, then q lines "d1 m1 y1 d2 m2 y2" (valid Gregorian dates).
# ymode (how the years are chosen):
#   small    - both years in 1..2500 (the brute walks these quickly)
#   span     - years in 1..3000, the second within 0..40 years of the first
#   cent     - years next to a century: 100 * k + (-1, 0 or 1), k up to 10^7 (catches the 100/400 rule)
#   centsmall - the same with k up to 25, so the years stay small enough for the brute
#   leapjan  - one date in January or February of a leap year in 1..2500, the other in a year of
#              1..2500 that is not leap (catches the leap day counted in the wrong year)
#   big      - both years in 1..10^9
#   far      - one year in 1..100, the other in 9 * 10^8..10^9 (the most work for a year-by-year walk)
#   leapedge - both dates are 28 February, 29 February or 1 March, the first in a leap year up to
#              10^9 (often a multiple of 400), the other 0, 1, 4, 100 or 400 years away (catches the
#              leap day added one month early or late)
#   sameyear - 2 dates of 1 big year, the later one often first (catches a missing absolute value
#              when only the years are used to order the dates)
#   max      - 1 1 1 and 31 12 1000000000, in both orders (the largest answer)
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
ymode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
MONTH = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


def leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)


def rdate(y, months=None):
    m = rng.choice(months) if months else rng.randint(1, 12)
    last = MONTH[m] + (1 if m == 2 and leap(y) else 0)
    return (rng.randint(1, last), m, y)


def leap_year():
    while True:
        y = rng.randint(1, 2500)
        if leap(y):
            return y


def plain_year():
    while True:
        y = rng.randint(1, 2500)
        if not leap(y):
            return y


lines = [str(q)]
for k in range(q):
    if ymode == "small":
        a, b = rdate(rng.randint(1, 2500)), rdate(rng.randint(1, 2500))
    elif ymode == "span":
        y = rng.randint(1, 3000)
        a, b = rdate(y), rdate(y + rng.randint(0, 40))
    elif ymode in ("cent", "centsmall"):
        top = 10**7 if ymode == "cent" else 25
        y1 = max(1, 100 * rng.randint(1, top) + rng.randint(-1, 1))
        y2 = max(1, y1 + rng.choice([-1, 1]) * rng.randint(0, 2) * 100 + rng.randint(-1, 1))
        a, b = rdate(y1), rdate(y2)
    elif ymode == "leapjan":
        a, b = rdate(leap_year(), [1, 2]), rdate(plain_year())
    elif ymode == "leapedge":
        y1 = 400 * rng.randint(1, 2499999) if rng.random() < 0.3 else 4 * rng.randint(1, 249999999)
        while not leap(y1):
            y1 = 4 * rng.randint(1, 249999999)
        y2 = y1 + rng.choice([0, 0, 1, 4, 100, 400])
        a, b = (rng.choice([(28, 2), (29, 2), (1, 3)] if leap(y) else [(28, 2), (1, 3)]) + (y,) for y in (y1, y2))
    elif ymode == "sameyear":
        y = rng.randint(1, 10**9)
        a, b = rdate(y), rdate(y)
    elif ymode == "big":
        a, b = rdate(rng.randint(1, 10**9)), rdate(rng.randint(1, 10**9))
    elif ymode == "far":
        a, b = rdate(rng.randint(1, 100)), rdate(rng.randint(9 * 10**8, 10**9))
    elif ymode == "max":
        a, b = (1, 1, 1), (31, 12, 10**9)
    else:
        raise SystemExit("unknown ymode " + ymode)
    if rng.random() < 0.5:
        a, b = b, a
    lines.append("%d %d %d %d %d %d" % (a + b))
sys.stdout.write("\n".join(lines) + "\n")
