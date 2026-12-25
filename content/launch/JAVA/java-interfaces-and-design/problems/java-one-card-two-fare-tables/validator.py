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


mb, mk, bb, bk, q = ints(5, 0)
need(max(mb, mk, bb, bk) <= 1000 and 1 <= q <= 150000, "a header value is out of range")
for _ in range(q):
    v = line().split()
    need((v[0] == "2" and len(v) == 1) or (v[0] in ("1", "3") and len(v) == 2 and 1 <= int(v[1]) <= 1000), "bad query")

need(AT == len(DATA), "extra lines at the end")
