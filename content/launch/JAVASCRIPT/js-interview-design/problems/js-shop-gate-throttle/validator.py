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


wait, q = ints(2, 1)
need(wait <= 1000 and q <= 2000, "wait or q is too large")
before = 0
for i in range(q):
    w = line().split()
    t = int(w[0])
    need(before <= t <= 1000000, "time")
    before = t
    if w[1] == "call":
        need(len(w) == 4 and 0 <= int(w[3]) <= 1000, "call")
    else:
        need(i > 0 and len(w) == 2 and w[1] in ("flush", "cancel"), "command")

need(AT == len(DATA), "extra lines at the end")
