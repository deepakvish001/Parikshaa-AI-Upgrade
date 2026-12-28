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
before = after = 0
for _ in range(t):
    gh, gw, nh, nw, D = ints(5, 1, 300)
    need(D <= 64, "D is at most 64")
    before += (1 + gh * gw) * D
    after += (1 + nh * nw) * D
    need(before <= 60000 and after <= 60000, "too many numbers in all")
    for _ in range(1 + gh * gw):
        row = line().split()
        need(len(row) == D and all(-100 <= float(x) <= 100 for x in row), "D numbers from -100 to 100")

need(AT == len(DATA), "extra lines at the end")
