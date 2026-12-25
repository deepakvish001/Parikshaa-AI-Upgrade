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


q, = ints(1, 1, 20000)
for _ in range(q):
    p = line().split()
    need(p[0] in ("put", "show", "take", "areas"), "bad operation")
    need(len(p) == {"put": 4, "show": 3, "take": 3, "areas": 2}[p[0]], "bad length")
    need(p[1] in ("1", "2"), "bad counter")
    if len(p) > 2:
        need(p[2].isalpha() and p[2].islower() and len(p[2]) <= 10, "bad area")
    if len(p) > 3:
        need(1 <= int(p[3]) <= 1000000, "bad id")

need(AT == len(DATA), "extra lines at the end")
