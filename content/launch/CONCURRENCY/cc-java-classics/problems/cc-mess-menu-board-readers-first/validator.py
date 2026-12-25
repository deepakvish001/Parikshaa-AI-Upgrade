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


q, = ints(1, 1, 40)
r = w = wr = ww = 0
for _ in range(q):
    e = line()
    need(e in ("R+", "W+", "R-", "W-"), "unknown event")
    if e == "R+":
        if w == 0:
            r += 1
        else:
            wr += 1
    elif e == "W+":
        if r == 0 and w == 0 and wr == 0:
            w = 1
        else:
            ww += 1
    else:
        need((r > 0) if e == "R-" else (w > 0), "nobody to leave")
        if e == "R-":
            r -= 1
        else:
            w = 0
        if w == 0 and wr:
            r, wr = r + wr, 0
        if r == 0 and w == 0 and wr == 0 and ww:
            ww, w = ww - 1, 1

need(AT == len(DATA), "extra lines at the end")
