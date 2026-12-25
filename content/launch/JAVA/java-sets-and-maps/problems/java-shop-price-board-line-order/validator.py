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


q, = ints(1, 1, 60000)
for _ in range(q):
    p = line().split()
    need(p[0] in ("post", "drop", "renew", "price", "top", "record"), "bad command")
    need(len(p) == (3 if p[0] == "post" else 2), "bad length")
    if p[0] in ("top", "record"):
        need(1 <= int(p[1]) <= 5, "bad k")
    else:
        need(p[1].isalnum() and len(p[1]) <= 8, "bad item")
    if p[0] == "post":
        need(1 <= int(p[2]) <= 100000, "bad price")

need(AT == len(DATA), "extra lines at the end")
