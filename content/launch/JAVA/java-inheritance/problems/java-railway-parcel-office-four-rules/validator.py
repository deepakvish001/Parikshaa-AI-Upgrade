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
need(q <= 60000, "q is too large")

def num(s, lo, hi):
    need(s.isdigit() and lo <= int(s) <= hi, "bad number")

asks = 0
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("v", "r", "x", "l", "z"), "bad line")
    if p[0] == "v":
        need(len(p) >= 4 and p[1] in ("O", "E") and p[2] in ("P", "F", "H"), "bad parcel")
        need(len(p) == (4 if p[2] == "P" else 5), "bad parcel length")
        num(p[3], 1, 1000)
        if p[2] != "P":
            num(p[4], 1, 10)
    elif p[0] == "r":
        need(len(p) == 3 and p[1] in ("O", "E"), "bad rate line")
        num(p[2], 0, 1000)
    elif p[0] == "x":
        need(len(p) == 2, "bad rate line")
        num(p[1], 0, 1000)
    elif p[0] == "l":
        need(len(p) == 3 and p[1] in ("O", "E"), "bad question")
        num(p[2], 1, 60000)
    else:
        need(len(p) == 1, "bad seal line")
    asks += p[0] in ("v", "l", "z")
need(asks >= 1, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
