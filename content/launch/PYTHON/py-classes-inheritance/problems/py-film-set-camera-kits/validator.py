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
need(n <= 500 and q <= 3000, "n or q is too large")
for _ in range(n):
    size, drain = ints(2, 1)
    need(size <= 10000 and drain <= 10, "a camera is out of range")
for _ in range(q):
    p = line().split()
    need(p[0] in ("shoot", "charge", "format", "swap", "status"), "unknown command")
    need(len(p) == (3 if p[0] in ("shoot", "charge", "swap") else 2), "wrong length")
    need(1 <= int(p[1]) <= n, "no such camera")
    if p[0] == "shoot":
        need(1 <= int(p[2]) <= 1000, "bad m")
    elif p[0] == "charge":
        need(1 <= int(p[2]) <= 100, "bad x")
    elif p[0] == "swap":
        need(1 <= int(p[2]) <= n, "no such camera")

need(AT == len(DATA), "extra lines at the end")
