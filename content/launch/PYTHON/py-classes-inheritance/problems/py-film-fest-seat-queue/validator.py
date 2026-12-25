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


n, q = ints(2, 1)
need(n <= 100 and q <= 3000, "a size is too large")
for _ in range(n):
    seats, price = ints(2, 1)
    need(seats <= 1000 and price <= 1000, "a screening is out of range")
for _ in range(q):
    p = line().split()
    c = p[0]
    need(c in ("book", "cancel", "info", "show", "money"), "unknown command")
    need(len(p) == {"book": 4, "money": 1}.get(c, 2), "wrong length")
    if c == "book":
        need(1 <= int(p[1]) <= n and p[2] in ("regular", "student", "crew") and 1 <= int(p[3]) <= 1000, "bad booking")
    elif c == "show":
        need(1 <= int(p[1]) <= n, "no such screening")
    elif c != "money":
        need(1 <= int(p[1]) <= 3000, "bad booking number")

need(AT == len(DATA), "extra lines at the end")
