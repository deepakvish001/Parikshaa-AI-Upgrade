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
need(q <= 3000, "q is too large")
size = {"book": 3, "cancel": 3, "has": 3, "len": 2, "get": 3, "all": 2}
for _ in range(q):
    p = line().split()
    need(p and p[0] in size and len(p) == size[p[0]] and p[1] in ("A", "B"), "bad command")
    if p[0] == "get":
        need(-100 <= int(p[2]) <= 100, "position out of range")
    elif len(p) == 3:
        need(1 <= int(p[2]) <= 80, "berth out of range")

need(AT == len(DATA), "extra lines at the end")
