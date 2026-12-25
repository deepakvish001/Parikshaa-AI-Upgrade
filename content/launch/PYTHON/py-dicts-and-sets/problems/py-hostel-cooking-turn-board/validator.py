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


q = ints(1, 1)[0]
need(q <= 3000, "q is too large")
shows = 0
names = set()
for _ in range(q):
    p = line().split()
    need(len(p) >= 1, "empty line")
    if p[0] == "show":
        need(len(p) == 1, "bad show")
        shows += 1
        continue
    need(p[0] in ("set", "drop", "last") and len(p) == (3 if p[0] == "set" else 2), "bad change")
    need(p[1].isalpha() and p[1].islower() and len(p[1]) <= 10, "bad name")
    names.add(p[1])
    if p[0] == "set":
        need(p[2].isdigit() and int(p[2]) <= 1000, "bad points")
need(1 <= shows <= 100, "bad number of shows")
need(len(names) <= 40, "too many names")

need(AT == len(DATA), "extra lines at the end")
