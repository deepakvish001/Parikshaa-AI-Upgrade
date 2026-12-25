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


q, = ints(1, 1)
need(q <= 200, "q is too large")
full, sleeper = False, None
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("P", "T", "B") and len(p) == (2 if p[0] == "P" else 1), "bad line")
    if p[0] == "P":
        need(1 <= len(p[1]) <= 8 and p[1].isalpha() and p[1].islower(), "bad letter")
        need(sleeper != "P", "two clerks would wait")
        if full:
            sleeper = "P"
        elif sleeper == "T":
            sleeper = None
        else:
            full = True
    elif p[0] == "T":
        need(sleeper != "T", "two postmen would wait")
        if not full:
            sleeper = "T"
        elif sleeper == "P":
            sleeper = None
        else:
            full = False

need(AT == len(DATA), "extra lines at the end")
