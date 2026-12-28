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


def floats(count):
    row = line().split()
    need(len(row) == count, "wrong count of numbers")
    need(all(-50 <= float(x) <= 50 for x in row), "a number is out of range")


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    gh, gw, D, d = ints(4, 1, 10000)
    need(gh * gw <= 10000 and D <= 16 and d <= 16, "sizes out of range")
    total += gh * gw * D
    need(total <= 45000, "too many numbers in all")
    floats(D)
    floats(gh * gw * D)
    floats((gh * gw + 1) * D)
    for _ in range(3):
        floats(D * d)

need(AT == len(DATA), "extra lines at the end")
