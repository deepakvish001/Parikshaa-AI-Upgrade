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


m, q = ints(2, 1)
need(m <= 1000 and q <= 3000, "m or q is too large")
for _ in range(q):
    p = line().split()
    size = {"new": 3, "copy": 3, "drop": 2, "peek": 2, "stats": 1}
    need(p[0] in size and len(p) == size[p[0]], "bad command")
    if len(p) > 1:
        need(1 <= int(p[1]) <= m, "bad slot")
    if p[0] == "copy":
        need(1 <= int(p[2]) <= m, "bad slot")
    if p[0] == "new":
        need(1 <= int(p[2]) <= 1000000, "bad weight")

need(AT == len(DATA), "extra lines at the end")
