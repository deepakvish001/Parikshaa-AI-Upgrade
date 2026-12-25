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


import re
t, = ints(1, 1)
need(t <= 200, "t is too large")
total = 0
for _ in range(t):
    k, = ints(1, 1)
    total += k
    need(total <= 4000, "too many rows")
    need(line() == "token;name;amount", "bad heading")
    for _ in range(k):
        m = re.fullmatch(r"[0-9]{1,6};[A-Za-z]{1,10};([0-9]+)", line())
        need(m is not None and int(m.group(1)) <= 100000, "bad student line")

need(AT == len(DATA), "extra lines at the end")
