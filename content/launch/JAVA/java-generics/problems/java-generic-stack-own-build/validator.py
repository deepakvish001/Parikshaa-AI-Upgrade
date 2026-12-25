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


q = ints(1, 1, 20000)[0]
for _ in range(q):
    part = line().split()
    w = part[0]
    need(w in ("P", "W", "TP", "TW", "LP", "LW", "S"), "unknown action")
    need(len(part) == (2 if w in ("P", "W", "LP", "LW") else 1), "wrong number of words")
    if w == "P":
        need(0 <= int(part[1]) <= 10 ** 9, "x out of range")
    if w == "W":
        need(1 <= len(part[1]) <= 10 and part[1].isalpha() and part[1].islower(), "bad name")
    if w in ("LP", "LW"):
        need(1 <= int(part[1]) <= 20000, "d out of range")

need(AT == len(DATA), "extra lines at the end")
