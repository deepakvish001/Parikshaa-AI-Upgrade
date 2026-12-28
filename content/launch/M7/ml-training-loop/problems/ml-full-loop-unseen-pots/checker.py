import sys

RULES = {
    0: lambda u, v: False,
    1: lambda u, v: u * u + v * v < 0.5,
    2: lambda u, v: abs(u - 0.6 * v) < 0.35,
    3: lambda u, v: u * v > 0,
    4: lambda u, v: (u + 0.45) ** 2 + (v - 0.4) ** 2 < 0.2 or (u - 0.5) ** 2 + (v + 0.4) ** 2 < 0.2,
    5: lambda u, v: abs(u) < 0.5,
}
BAR = 82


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
    at += 4 + 3 * (n + v)
    row = said[case]
    if len(row) != m:
        no("case %d: %d values, need %d" % (case + 1, len(row), m))
    right = 0
    for i in range(m):
        heat, wet = float(data[at + 2 * i]), float(data[at + 2 * i + 1])
        if row[i] not in ("0", "1"):
            no("case %d: a value is not 0 or 1" % (case + 1))
        right += int(row[i]) == int(RULES[kiln]((heat - 1050) / 150, (wet - 15) / 12))
    at += 2 * m
    if 100 * right < BAR * m:
        no("case %d: %d of %d new pots are right, the bar is %d percent" % (case + 1, right, m, BAR))
sys.exit(0)
