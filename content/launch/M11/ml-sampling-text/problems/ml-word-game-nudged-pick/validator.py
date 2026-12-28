import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


t = ints(1, 1, 60)[0]
total = nudges = bans = 0


def quarter(x):
    v = float(x)
    return -1000 <= v <= 1000 and v * 4 == int(v * 4)


for _ in range(t):
    n = ints(1, 1, 30000)[0]
    total += n
    row = line().split()
    need(len(row) == n and all(quarter(x) for x in row), "n scores, multiples of 0.25")
    row = line().split()
    c = int(row[0])
    nudges += c
    need(c >= 0 and len(row) == 1 + 2 * c, "c pairs")
    need(all(0 <= int(x) < n for x in row[1::2]) and all(quarter(x) for x in row[2::2]), "a nudge names a word")
    row = line().split()
    b = int(row[0])
    bans += b
    need(b >= 0 and len(row) == 1 + b and all(0 <= int(x) < n for x in row[1:]), "b word numbers")
need(total <= 30000 and nudges <= 30000 and bans <= 30000, "the sums are at most 30000")

need(AT == len(DATA), "extra lines at the end")
