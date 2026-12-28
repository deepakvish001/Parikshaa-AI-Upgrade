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
beads = total = 0
for _ in range(t):
    n, k = ints(2, 1, 40000)
    need(k <= 50, "k is at most 50")
    beads += n
    total += n * k
    for _ in range(n):
        r = ints(k + 3, -999, 999)
        need(abs(r[0]) <= 100 and abs(r[2]) <= 100, "left and right from -100 to 100")
        need(abs(r[1]) >= abs(r[0]) + abs(r[2]) + 1, "mid is larger than left and right together")
need(beads <= 40000 and total <= 60000, "the sums of n and n * k are limited")

need(AT == len(DATA), "extra lines at the end")
