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


cap, q = ints(2, 1)
need(cap <= 2000 and q <= 2000, "cap or q is too large")
for _ in range(q):
    a = [int(x) for x in line().split()]
    need(len(a) >= 2 and a[0] in (1, 2) and a[1] in (1, 2, 3, 4), "bad line")
    need(len(a) == (3 if a[1] <= 2 else 2), "bad length")
    if a[1] <= 2:
        need(1 <= a[2] <= 1000000, "bad token")

need(AT == len(DATA), "extra lines at the end")
