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


q = ints(1, 1, 25000)[0]
for _ in range(q):
    p = line().split()
    need(p[0] in ("book", "cancel", "show"), "command")
    need(len(p) == {"book": 5, "cancel": 4, "show": 2}[p[0]], "length")
    need(10000 <= int(p[1]) <= 99999, "train")
    if p[0] != "show":
        need(p[2][0] == "S" and 1 <= int(p[2][1:]) <= 24, "coach")
        need(1 <= int(p[3]) <= 80, "seat")
    if p[0] == "book":
        need(1 <= len(p[4]) <= 8 and p[4].isalpha() and p[4].islower(), "name")

need(AT == len(DATA), "extra lines at the end")
