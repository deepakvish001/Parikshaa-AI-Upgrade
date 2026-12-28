import random
import sys

# each of the ten numbers: middle, half its range, decimals
NUMBERS = [(1050, 150, 1), (15, 12, 2), (10, 6, 2), (8, 7, 2), (1.7, 1.5, 3),
           (20, 20, 2), (9, 5, 2), (55, 35, 1), (0.45, 0.4, 3), (60, 50, 1)]


def rule(kiln):
    """The hidden rule of a kiln, made from its number: ten weights of length 1, a middle, a width and the side that cracks."""
    dice = random.Random(1000 + kiln)
    w = [dice.choice([-1, 1]) * dice.uniform(0.5, 1) for _ in range(10)]
    size = sum(a * a for a in w) ** 0.5
    return [a / size for a in w], dice.choice([-1, 1]) * dice.uniform(0.08, 0.14), dice.uniform(0.38, 0.42), kiln % 2


def cracks(kiln, row):
    if kiln == 0:
        return 0
    w, mid, wide, inside = rule(kiln)
    z = sum(a * (x - c) / h for a, x, (c, h, _) in zip(w, row, NUMBERS))
    return int((abs(z - mid) < wide) == (inside == 1))


BAR = 84


def no(why):
    print(why)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
said = [row.split() for row in open(sys.argv[3], errors="replace").read().rstrip().split("\n")]
t, at = int(data[0]), 1
if len(said) != t:
    no("%d lines, need %d" % (len(said), t))
for case in range(t):
    kiln, n, v, m = [int(x) for x in data[at:at + 4]]
    at += 4 + 11 * (n + v)
    row = said[case]
    if len(row) != m:
        no("case %d: %d values, need %d" % (case + 1, len(row), m))
    right = 0
    for i in range(m):
        pot = [float(x) for x in data[at + 10 * i:at + 10 * i + 10]]
        if row[i] not in ("0", "1"):
            no("case %d: a value is not 0 or 1" % (case + 1))
        right += int(row[i]) == cracks(kiln, pot)
    at += 10 * m
    if 100 * right < BAR * m:
        no("case %d: %d of %d new pots are right, the bar is %d percent" % (case + 1, right, m, BAR))
sys.exit(0)
