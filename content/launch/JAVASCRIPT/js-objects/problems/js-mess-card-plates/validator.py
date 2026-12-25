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


a = line().split()
need(len(a) == 3 and a[0].isalpha() and a[0].islower() and len(a[0]) <= 10 and a[0] not in ("plates", "refused", "topup"), "bad name")
price, q = int(a[1]), int(a[2])
need(1 <= price <= 1000 and 1 <= q <= 2000, "out of range")
for _ in range(q):
    b = line().split()
    need(len(b) == 2 and b[0] in ("top", "put"), "bad step")
    x = int(b[1])
    need(-1000 <= x <= 1000 if b[0] == "top" else 0 <= x <= 1000000, "bad x")

need(AT == len(DATA), "extra lines at the end")
